// Supabase Edge Function: delete-test-user
// Deploy with verify_jwt = false because this public course uses a publishable key.
// Authorization is enforced by the server-side DATALAB_DELETE_KEY secret.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") return json({ success: false, error: "Método no permitido." }, 405);

  try {
    const { userId, adminKey } = await req.json();
    const expectedKey = Deno.env.get("DATALAB_DELETE_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!expectedKey || !supabaseUrl || !serviceRoleKey) {
      console.error("Faltan secretos requeridos en la función.");
      return json({ success: false, error: "La función no está configurada correctamente." }, 500);
    }
    if (typeof adminKey !== "string" || adminKey !== expectedKey) {
      return json({ success: false, error: "Clave de administración incorrecta." }, 401);
    }
    if (typeof userId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) {
      return json({ success: false, error: "ID de usuario no válido." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: user, error: userError } = await admin
      .from("course_test_users").select("id,full_name").eq("id", userId).maybeSingle();
    if (userError) throw userError;
    if (!user) return json({ success: false, error: "No existe un usuario con ese ID." }, 404);

    const { error: progressError } = await admin.from("course_test_progress").delete().eq("user_id", userId);
    if (progressError) throw progressError;
    const { error: enrollmentError } = await admin.from("course_test_enrollments").delete().eq("user_id", userId);
    if (enrollmentError) throw enrollmentError;
    const { data: deleted, error: deleteError } = await admin
      .from("course_test_users").delete().eq("id", userId).select("id");
    if (deleteError) throw deleteError;
    if (!deleted?.length) throw new Error("La base de datos no confirmó el borrado del usuario.");

    return json({ success: true, deletedName: user.full_name });
  } catch (error) {
    console.error("delete-test-user:", error);
    return json({ success: false, error: "Error interno al eliminar. Revisa los registros de la función." }, 500);
  }
});
