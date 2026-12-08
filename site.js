document.addEventListener("DOMContentLoaded",()=>{
  const nav = document.querySelector(".home-topbar .nav");
  const loginLink = document.querySelector(".home-topbar .nav-cta");
  function applyAuthState(session) {
    const signedIn = !!session?.user;
    document.body.classList.toggle("is-authenticated", signedIn);
    if (loginLink) {
      loginLink.hidden = signedIn;
      loginLink.setAttribute("aria-hidden", signedIn ? "true" : "false");
    }
    if (nav) nav.setAttribute("aria-hidden", signedIn ? "false" : "true");
  }
  (async () => {
    try {
      if (!window.supabase?.createClient) return;
      const response = await fetch("/api/config", { cache: "no-store" });
      if (!response.ok) return;
      const config = await response.json();
      if (!config.url || !config.publishableKey) return;
      const client = window.supabase.createClient(config.url, config.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" }
      });
      const { data } = await client.auth.getSession();
      applyAuthState(data.session);
      client.auth.onAuthStateChange((_event, session) => applyAuthState(session));
    } catch (error) {
      console.warn("Could not read archive sign-in state:", error);
    }
  })();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const target=document.querySelector(a.getAttribute("href"));if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"});}}));});