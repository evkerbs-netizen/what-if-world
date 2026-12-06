(function () {
  const $ = id => document.getElementById(id);
  const notice = $("notice");
  let supabaseClient = null;
  let mode = "signin";
  let recoveryMode = false;

  function message(text, isError) {
    notice.textContent = text;
    notice.classList.toggle("error", !!isError);
    notice.hidden = !text;
  }
  function setMode(next) {
    mode = next;
    document.querySelectorAll("[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === mode));
    $("nameField").hidden = mode !== "signup";
    $("forgotButton").hidden = mode !== "signin";
    $("password").autocomplete = mode === "signup" ? "new-password" : "current-password";
    $("submitButton").textContent = recoveryMode ? "Update password ↗" : (mode === "signup" ? "Create account ↗" : "Sign in ↗");
    message("");
  }
  async function ensureProfile(session) {
    if (!session?.user?.id || !supabaseClient) return;
    const displayName = session.user.user_metadata?.display_name || null;
    const { error } = await supabaseClient.from("profiles").upsert({ id: session.user.id, display_name: displayName }, { onConflict: "id" });
    if (error) console.warn("Profile sync deferred:", error.message);
  }
  function showSession(session) {
    const signedIn = !!session;
    $("authForms").hidden = signedIn;
    $("signedIn").hidden = !signedIn;
    if (session) $("accountEmail").textContent = session.user.email || "Your account";
  }
  async function start() {
    try {
      if (!window.supabase || !window.supabase.createClient) throw new Error("The account library could not load. Refresh the page and try again.");
      const response = await fetch("/api/config", { cache: "no-store" });
      const config = await response.json();
      if (!response.ok) throw new Error(config.error || "Account service is not configured yet.");
      supabaseClient = window.supabase.createClient(config.url, config.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      showSession(data.session);
      if (data.session) ensureProfile(data.session);
      supabaseClient.auth.onAuthStateChange((_event, session) => { showSession(session); if (session) setTimeout(() => ensureProfile(session), 0); });
      const params = new URLSearchParams(location.search);
      if (params.get("error_description")) message(params.get("error_description"), true);
      if (location.hash.includes("type=recovery")) { recoveryMode = true; $("authForms").hidden = false; $("signedIn").hidden = true; $("password").value = ""; $("password").autocomplete = "new-password"; $("password").placeholder = "Enter your new password"; $("forgotButton").hidden = true; document.querySelector(".tabs").hidden = true; $("nameField").hidden = true; $("submitButton").textContent = "Update password ↗"; message("Enter a new password to finish account recovery."); }
    } catch (error) {
      message(error.message || "Could not connect to the account service.", true);
      $("submitButton").disabled = true;
    }
  }

  document.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => setMode(button.dataset.tab)));
  $("authForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!supabaseClient) return;
    const email = $("email").value.trim();
    const password = $("password").value;
    if (recoveryMode) {
      const { error } = await supabaseClient.auth.updateUser({ password });
      if (error) { message(error.message, true); return; }
      recoveryMode = false;
      history.replaceState(null, "", location.pathname);
      message("Password updated. You can now sign in with your new password.");
      $("password").value = "";
      setMode("signin");
      return;
    }
    const button = $("submitButton");
    button.disabled = true;
    message(mode === "signup" ? "Creating your account…" : "Signing in…");
    try {
      if (mode === "signup") {
        const { data, error } = await supabaseClient.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: location.origin + "/account.html",
            data: { display_name: $("displayName").value.trim() }
          }
        });
        if (error) throw error;
        if (data.session) {
          const user = data.user;
          if (user) await supabaseClient.from("profiles").upsert({ id: user.id, display_name: $("displayName").value.trim() || null });
          showSession(data.session);
          await ensureProfile(data.session);
          message("Account created. You are signed in.");
        } else {
          message("Registration started. Check your email and confirm your address before signing in.");
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        showSession(data.session);
        await ensureProfile(data.session);
        message("You are signed in.");
      }
    } catch (error) {
      message(error.message || "Something went wrong. Please try again.", true);
    } finally {
      button.disabled = false;
    }
  });

  $("forgotButton").addEventListener("click", async () => {
    if (!supabaseClient) return;
    const email = $("email").value.trim();
    if (!email) return message("Enter your email address first.", true);
    try {
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/account.html" });
      if (error) throw error;
      message("If this email is registered, a password reset link will be sent.");
    } catch (error) {
      message(error.message || "Could not request a password reset.", true);
    }
  });

  $("signOutButton").addEventListener("click", async () => {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) message(error.message, true);
    else { showSession(null); message("You have signed out."); }
  });

  const requestedMode = new URLSearchParams(location.search).get("mode");
  setMode(requestedMode === "signup" ? "signup" : "signin");
  start();
})();
