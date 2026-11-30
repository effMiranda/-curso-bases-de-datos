(() => {
  const cfg = window.DATALAB_SUPABASE;
  const statusEl = document.getElementById("connectionStatus");
  const authPanel = document.getElementById("authPanel");
  const workspace = document.getElementById("workspace");
  const authForm = document.getElementById("authForm");
  const authFeedback = document.getElementById("authFeedback");
  const signupFields = document.getElementById("signupFields");
  let mode = "login", client, user, projects = [], selectedProject = null, records = [], editingId = null;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const say = (el, msg, good=false) => { el.textContent = msg; el.style.color = good ? "#168765" : "#bd4c58"; };
  const fail = (err) => err?.message || "Ocurrió un error. Revisa la configuración y vuelve a intentar.";

  document.querySelectorAll("[data-auth]").forEach(btn => btn.addEventListener("click", () => {
    mode = btn.dataset.auth; document.querySelectorAll("[data-auth]").forEach(b => b.classList.toggle("active", b===btn));
    signupFields.hidden = mode !== "signup"; $("authSubmit").textContent = mode === "signup" ? "Crear cuenta" : "Entrar";
    $("password").autocomplete = mode === "signup" ? "new-password" : "current-password"; authFeedback.textContent = "";
  }));

  async function init() {
    if (!window.supabase || !cfg?.url || !cfg?.publishableKey) { statusEl.textContent = "Falta configuración"; say(authFeedback,"No se pudo cargar la conexión Supabase."); return; }
    client = window.supabase.createClient(cfg.url, cfg.publishableKey);
    statusEl.textContent = "Supabase conectado";
    const {data:{session}} = await client.auth.getSession();
    if (session) { user = session.user; await showWorkspace(); }
    client.auth.onAuthStateChange(async (_event, sessionNow) => {
      user = sessionNow?.user || null;
      if (user) await showWorkspace(); else { authPanel.hidden=false; workspace.hidden=true; }
    });
  }

  authForm.addEventListener("submit", async e => {
    e.preventDefault(); say(authFeedback,"Procesando…",true);
    const email=$("email").value.trim(), password=$("password").value;
    let result;
    if (mode==="signup") {
      result = await client.auth.signUp({email,password,options:{data:{full_name:$("fullName").value.trim(),rut:$("rut").value.trim()}}});
      if (!result.error && !result.data.session) say(authFeedback,"Cuenta creada. Confirma tu correo y luego inicia sesión para entrar al curso.",true);
      else if (!result.error && result.data.session) { say(authFeedback,"Cuenta creada. Abriendo tus cursos…",true); window.location.href="index.html?desde=registro-lab"; return; }
    } else result = await client.auth.signInWithPassword({email,password});
    if (result.error) say(authFeedback,fail(result.error)); else if (mode==="login") { user=result.data.user; say(authFeedback,"Sesión iniciada. Abriendo tus cursos…",true); window.location.href="index.html?desde=login-lab"; }
  });

  async function showWorkspace() {
    authPanel.hidden=true; workspace.hidden=false;
    $("welcomeName").textContent = "Hola, " + (user.user_metadata?.full_name || user.email || "usuario");
    await ensureProfile(); await loadProjects();
  }
  async function ensureProfile() {
    const meta=user.user_metadata||{};
    const {error}=await client.from("lab_profiles").upsert({id:user.id,full_name:meta.full_name||"",rut:meta.rut||null},{onConflict:"id"});
    if(error) console.warn("Perfil:",error.message);
  }
  async function loadProjects() {
    const {data,error}=await client.from("lab_projects").select("*").order("created_at",{ascending:false});
    if(error){$("projectList").textContent=fail(error);return;}
    projects=data||[]; $("projectCount").textContent=projects.length;
    $("projectList").innerHTML=projects.length?projects.map(p=>`<div class="project-item ${selectedProject===p.id?"active":""}" data-project="${p.id}" role="button" tabindex="0"><b>${esc(p.name)}</b><small>${esc(p.description)}</small><button class="delete-project" data-delete-project="${p.id}" aria-label="Eliminar proyecto">×</button></div>`).join(""):'<p class="muted">Todavía no hay proyectos. Crea el primero arriba.</p>';
    if(selectedProject && !projects.some(p=>p.id===selectedProject)) selectedProject=null;
    if(!selectedProject && projects.length) selectedProject=projects[0].id;
    renderProjectSelection(); if(selectedProject) await loadRecords(); else showEmpty();
  }
  function renderProjectSelection(){
    document.querySelectorAll("[data-project]").forEach(b=>b.classList.toggle("active",b.dataset.project===selectedProject));
    const p=projects.find(x=>x.id===selectedProject); $("recordsTitle").textContent=p?p.name:"Selecciona un proyecto";
  }
  function showEmpty(){ $("recordsArea").hidden=false; $("recordEditor").hidden=true; $("recordsList").innerHTML=""; $("recordCount").textContent="0"; }
  async function loadRecords(){
    renderProjectSelection(); $("recordsArea").hidden=true;
    const {data,error}=await client.from("lab_records").select("*").eq("project_id",selectedProject).order("created_at",{ascending:false});
    if(error){$("recordsArea").hidden=false;$("recordsArea").textContent=fail(error);return;}
    records=data||[];$("recordCount").textContent=records.length;$("recordsList").innerHTML=records.map(r=>`<article class="record-item"><pre>${esc(JSON.stringify(r.data,null,2))}</pre><div class="record-actions"><button data-edit-record="${r.id}">Editar</button><button class="danger" data-delete-record="${r.id}">Eliminar</button></div></article>`).join("")||'<p class="muted">Este proyecto todavía no tiene registros.</p>';
    $("recordEditor").hidden=false;
  }
  $("projectForm").addEventListener("submit",async e=>{
    e.preventDefault();const name=$("projectName").value.trim(),description=$("projectDescription").value.trim();if(!name)return;
    const {data,error}=await client.from("lab_projects").insert({owner_id:user.id,name,description}).select().single();
    if(error){alert(fail(error));return;} $("projectForm").reset();selectedProject=data.id;await loadProjects();
  });
  $("projectList").addEventListener("keydown",async e=>{
    if(e.key!=="Enter"&&e.key!==" ")return;
    const item=e.target.closest("[data-project]");
    if(!item||e.target.closest("[data-delete-project]"))return;
    e.preventDefault();selectedProject=item.dataset.project;renderProjectSelection();await loadRecords();
  });
  $("projectList").addEventListener("click",async e=>{
    const del=e.target.closest("[data-delete-project]");
    if(del){e.preventDefault();e.stopPropagation();if(!confirm("¿Eliminar este proyecto y todos sus registros?"))return;const {error}=await client.from("lab_projects").delete().eq("id",del.dataset.deleteProject);if(error)alert(fail(error));else{if(selectedProject===del.dataset.deleteProject)selectedProject=null;await loadProjects();}return;}
    const item=e.target.closest("[data-project]");if(item){selectedProject=item.dataset.project;renderProjectSelection();await loadRecords();}
  });
  $("saveRecordBtn").addEventListener("click",async()=>{
    let data;try{data=JSON.parse($("recordJson").value);}catch(_){say($("recordFeedback"),"El JSON no es válido.");return;}
    if(!data || Array.isArray(data) || typeof data!=="object"){say($("recordFeedback"),"El registro debe ser un objeto JSON.");return;}
    const payload={project_id:selectedProject,owner_id:user.id,data,updated_at:new Date().toISOString()};
    const q=editingId?client.from("lab_records").update(payload).eq("id",editingId):client.from("lab_records").insert(payload);
    const {error}=await q;if(error){say($("recordFeedback"),fail(error));return;}
    editingId=null;$("saveRecordBtn").textContent="Guardar registro";$("recordJson").value=JSON.stringify({nombre:"Producto de prueba",stock:25,activo:true},null,2);say($("recordFeedback"),"Registro guardado en Supabase.",true);await loadRecords();
  });
  $("recordsList").addEventListener("click",async e=>{
    const edit=e.target.closest("[data-edit-record]");if(edit){const r=records.find(x=>x.id===edit.dataset.editRecord);if(r){editingId=r.id;$("recordJson").value=JSON.stringify(r.data,null,2);$("saveRecordBtn").textContent="Actualizar registro";}return;}
    const del=e.target.closest("[data-delete-record]");if(del&&confirm("¿Eliminar este registro?")){const {error}=await client.from("lab_records").delete().eq("id",del.dataset.deleteRecord);if(error)alert(fail(error));else await loadRecords();}
  });
  $("cancelEditBtn").addEventListener("click",()=>{editingId=null;$("recordJson").value=JSON.stringify({nombre:"Producto de prueba",stock:25,activo:true},null,2);$("saveRecordBtn").textContent="Guardar registro";$("recordFeedback").textContent="";});
  $("logoutBtn").addEventListener("click",async()=>{await client.auth.signOut();user=null;});
  init().catch(err=>{statusEl.textContent="Error de conexión";say(authFeedback,fail(err));});
})();