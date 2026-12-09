(function () {
  const CONFIG_URL = "/api/config";
  let clientPromise = null;
  let mutationQueue = Promise.resolve();

  // Serialize writes so a late save cannot race and undo a delete.
  function enqueueMutation(operation) {
    const result = mutationQueue.catch(() => undefined).then(operation);
    mutationQueue = result.catch(() => undefined);
    return result;
  }

  async function client() {
    if (clientPromise) return clientPromise;
    clientPromise = (async () => {
      if (!window.supabase?.createClient) throw new Error("The account library could not load.");
      const response = await fetch(CONFIG_URL, { cache: "no-store" });
      const config = await response.json();
      if (!response.ok) throw new Error(config.error || "Cloud storage is not configured.");
      return window.supabase.createClient(config.url, config.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    })();
    try { return await clientPromise; } catch (error) { clientPromise = null; throw error; }
  }

  async function signedInClient() {
    const db = await client();
    const { data, error } = await db.auth.getSession();
    if (error) throw error;
    if (!data.session?.user?.id) return null;
    return { db, user: data.session.user };
  }

  async function listWorlds() {
    const auth = await signedInClient();
    if (!auth) return null;
    const { data, error } = await auth.db.from("worlds")
      .select("world_id,title,world_data,updated_at")
      .eq("user_id", auth.user.id)
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return data.map(row => ({ ...row.world_data, id: row.world_id, title: row.title || row.world_data?.title || "" }));
  }

  async function saveWorld(world) {
    if (!world?.id) throw new Error("A world ID is required for cloud saving.");
    return enqueueMutation(async () => {
      const auth = await signedInClient();
      if (!auth) return false;
      const payload = {
        user_id: auth.user.id,
        world_id: String(world.id),
        title: String(world.title || "Untitled world"),
        world_data: world,
        updated_at: new Date().toISOString()
      };
      const { error } = await auth.db.from("worlds").upsert(payload, { onConflict: "user_id,world_id" });
      if (error) throw error;
      return true;
    });
  }

  async function removeWorld(id) {
    if (id == null || String(id).trim() === "") throw new Error("A world ID is required for cloud deletion.");
    return enqueueMutation(async () => {
      const auth = await signedInClient();
      if (!auth) return false;
      const { error } = await auth.db.from("worlds").delete().eq("user_id", auth.user.id).eq("world_id", String(id));
      if (error) throw error;
      return true;
    });
  }

  window.WIWCloud = { client, signedInClient, listWorlds, saveWorld, removeWorld };
})();