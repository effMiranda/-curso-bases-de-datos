import { PGlite } from 'https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.3.14/dist/index.js';
const $=s=>document.querySelector(s);
const editor=$('#sqlEditor'),runBtn=$('#runSql'),status=$('#engineStatus'),message=$('#queryMessage'),results=$('#queryResults'),meta=$('#resultMeta'),tree=$('#schemaTree');
let db,studentId,activeDataDir;
function setStatus(text,kind=''){status.textContent=text;status.className='engine-status '+kind;}
function renderResults(resultSets){
 results.replaceChildren();let shown=0;
 for(const result of resultSets||[]){
  if(!result||!result.fields||!result.fields.length)continue;
  shown++;const table=document.createElement('table'),thead=document.createElement('thead'),tr=document.createElement('tr');
  result.fields.forEach(field=>{const th=document.createElement('th');th.textContent=field.name;tr.append(th)});thead.append(tr);table.append(thead);
  const tbody=document.createElement('tbody');
  (result.rows||[]).forEach(row=>{const line=document.createElement('tr');result.fields.forEach(field=>{const td=document.createElement('td');const value=row[field.name];td.textContent=value===null?'NULL':typeof value==='object'?JSON.stringify(value):String(value);line.append(td)});tbody.append(line)});
  table.append(tbody);results.append(table);
 }
 if(!shown){const empty=document.createElement('div');empty.className='empty-state';empty.textContent='Instrucción ejecutada. No hay filas para mostrar.';results.append(empty)}
 const count=(resultSets||[]).reduce((n,r)=>n+(r?.rows?.length||0),0);meta.textContent= count+' fila(s) devuelta(s)';
}
async function refreshSchema(){
 if(!db)return;
 try{const r=await db.query("SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY table_name");
 tree.replaceChildren();const heading=document.createElement('div');heading.className='schema-group';heading.textContent='▾ TABLAS ('+r.rows.length+')';tree.append(heading);
  if(!r.rows.length){const p=document.createElement('p');p.className='muted';p.textContent='Todavía no hay tablas. Ejecuta CREATE TABLE o carga el ejemplo.';tree.append(p)}
  for(const row of r.rows){const wrap=document.createElement('div');wrap.className='schema-table';wrap.textContent='▦ '+row.table_name;const cols=await db.query('SELECT column_name,data_type,is_nullable FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 ORDER BY ordinal_position',['public',row.table_name]);const small=document.createElement('small');small.textContent=cols.rows.map(c=>c.column_name+' · '+c.data_type+(c.is_nullable==='NO'?' · NOT NULL':'')).join('\n');wrap.append(small);tree.append(wrap)}
 }catch(e){tree.textContent='No se pudo leer el esquema: '+e.message}
}
async function executeSql(){
 if(!db)return;const sql=editor.value.trim();if(!sql)return;
 runBtn.disabled=true;message.textContent='Ejecutando…';
 try{const output=await db.exec(sql);renderResults(output);message.textContent='SQL ejecutado correctamente.';await refreshSchema()}
 catch(e){results.replaceChildren();const error=document.createElement('pre');error.className='sql-error';error.textContent=e.message||String(e);results.append(error);meta.textContent='Error SQL';message.textContent='Revisa la instrucción y vuelve a intentarlo.'}
 finally{runBtn.disabled=false}
}
async function start(){
 try{studentId=sessionStorage.getItem('efflab-active-user-id');if(!studentId){setStatus('Inicia sesión en EffLab primero','error');message.textContent='Vuelve al curso, selecciona tu usuario y abre SQL Studio desde el menú. Así tu base queda separada de la de otros alumnos.';return;}setStatus('Preparando PostgreSQL…');activeDataDir=localStorage.getItem('efflab-pglite-db-'+studentId)||('idb://efflab-postgres-'+encodeURIComponent(studentId));db=await PGlite.create(activeDataDir);await db.waitReady;setStatus('PostgreSQL listo · guardado local','ready');runBtn.disabled=false;message.textContent='Base de datos lista. Ejecuta tu primera consulta.';await refreshSchema()}
 catch(e){console.error(e);setStatus('No se pudo iniciar PostgreSQL','error');message.textContent='Error al iniciar el motor: '+e.message}
}

async function exportBackup(){
 if(!db)return;
 try{
  message.textContent='Preparando respaldo…';
  const file=await db.dumpDataDir('gzip');
  const url=URL.createObjectURL(file),a=document.createElement('a');
  a.href=url;a.download='efflab-postgres-'+studentId+'-'+new Date().toISOString().slice(0,10)+'.tar.gz';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  message.textContent='Respaldo descargado. Guárdalo en un lugar seguro.';
 }catch(e){message.textContent='No se pudo crear el respaldo: '+e.message}
}
async function importBackup(file){
 if(!file||!studentId)return;
 if(!confirm('Se restaurará este respaldo como tu base activa. La base actual no se borrará, pero dejará de ser la activa. ¿Continuar?'))return;
 try{
  message.textContent='Restaurando respaldo…';runBtn.disabled=true;
  const newDataDir='idb://efflab-postgres-'+encodeURIComponent(studentId)+'-restored-'+Date.now();
  const restored=await PGlite.create(newDataDir,{loadDataDir:file});
  await restored.waitReady;
  const previous=db;db=restored;activeDataDir=newDataDir;
  localStorage.setItem('efflab-pglite-db-'+studentId,newDataDir);
  await previous.close();
  await refreshSchema();
  message.textContent='Respaldo restaurado correctamente. Esta es ahora tu base activa.';
  setStatus('PostgreSQL listo · respaldo restaurado','ready');
 }catch(e){console.error(e);message.textContent='No se pudo restaurar el respaldo: '+e.message;setStatus('Error al restaurar','error')}
 finally{runBtn.disabled=false}
}

runBtn.addEventListener('click',executeSql);
$('#exportBackup').addEventListener('click',exportBackup);
$('#importBackup').addEventListener('click',()=>$('#backupFile').click());
$('#backupFile').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value='';});
editor.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();executeSql()}});
$('#refreshSchema').addEventListener('click',refreshSchema);
document.querySelectorAll('[data-example]').forEach(btn=>btn.addEventListener('click',()=>{editor.value=btn.dataset.example;editor.focus()}));
$('#sampleBtn').addEventListener('click',()=>{editor.value=`CREATE TABLE IF NOT EXISTS productos (\n id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n nombre VARCHAR(100) NOT NULL,\n precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0)\n);\n\nINSERT INTO productos (nombre, precio) VALUES\n ('Teclado', 15990), ('Mouse', 8990)\nON CONFLICT DO NOTHING;\n\nSELECT * FROM productos ORDER BY nombre;`;editor.focus()});
$('#resetBtn').addEventListener('click',async()=>{if(!confirm('Esto eliminará todas las tablas y datos de tu base local. ¿Continuar?'))return;editor.value='DROP SCHEMA public CASCADE; CREATE SCHEMA public;';await executeSql()});
start();