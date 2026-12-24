(function () {
  const $ = id => document.getElementById(id);
  const notice = $("notice");
  const tr = key => window.WIW_I18N ? window.WIW_I18N.translate(key) : key;
  let supabaseClient = null;
  let ownerCheckUserId = null;
  let mode = "signin";
  let recoveryMode = false;

  function message(text, isError) {
    notice.textContent = text;
    notice.classList.toggle("error", !!isError);
    notice.hidden = !text;
  }
  function setVisible(element, visible, display = "block") {
    if (!element) return;
    element.hidden = !visible;
    element.style.setProperty("display", visible ? display : "none", "important");
    element.style.setProperty("visibility", visible ? "visible" : "hidden", "important");
    element.style.setProperty("pointer-events", visible ? "auto" : "none", "important");
  }
  function setAuthDecoration(state) {
    const card = document.querySelector(".account-card");
    if (card) card.dataset.authMode = state;
    const heading = $("authModeHeading");
    const footer = $("authModeFooter");
    if (heading) {
      heading.textContent = state === "signup" ? "Регистрация" : state === "recovery" ? "Новый пароль" : "";
      setVisible(heading, state === "signup" || state === "recovery", "grid");
    }
    if (footer) {
      footer.textContent = state === "signup" ? "Уже есть аккаунт? Войти" : "";
      setVisible(footer, state === "signup", "grid");
    }
  }
  function resetPasswordVisibility() {
    const input = $("password");
    const toggle = $("togglePassword");
    input.type = "password";
    if (toggle) {
      toggle.setAttribute("aria-pressed", "false");
      toggle.setAttribute("aria-label", "Показать пароль");
      toggle.textContent = "Показать пароль";
    }
  }
  function enterRecoveryMode() {
    recoveryMode = true;
    $("authForms").hidden = false;
    $("signedIn").hidden = true;
    setVisible($("emailField"), false);
    $("email").required = false;
    $("password").value = "";
    resetPasswordVisibility();
    $("password").required = true;
    $("password").autocomplete = "new-password";
    $("password").placeholder = tr("Enter your new password");
    setVisible($("forgotButton"), false);
    setVisible(document.querySelector(".tabs"), false);
    setVisible($("nameField"), false);
    $("submitButton").textContent = tr("Update password ↗");
    setAuthDecoration("recovery");
    message(tr("Email confirmed. Enter a new password to finish account recovery."));
  }
  function setMode(next) {
    mode = next === "signup" ? "signup" : "signin";
    recoveryMode = false;
    document.querySelectorAll("[data-tab]").forEach(button => {
      const active = button.dataset.tab === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    setVisible($("emailField"), true);
    $("email").required = true;
    setVisible($("nameField"), mode === "signup");
    setVisible($("forgotButton"), mode === "signin");
    setVisible(document.querySelector(".tabs"), true, "block");
    $("password").required = true;
    $("password").autocomplete = mode === "signup" ? "new-password" : "current-password";
    $("password").placeholder = "Не менее 8 символов";
    setAuthDecoration(mode);
    $("submitButton").textContent = mode === "signup" ? "Зарегистрироваться ↗" : "Войти ↗";
    message("");
  }
  async function ensureProfile(session) {
    if (!session?.user?.id || !supabaseClient) return;
    const displayName = session.user.user_metadata?.display_name || null;
    const { error } = await supabaseClient.from("profiles").upsert({ id: session.user.id, display_name: displayName }, { onConflict: "id" });
    if (error) console.warn("Profile sync deferred:", error.message);
  }
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  function withTimeout(promise, ms, label) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(label + " timed out")), ms))
    ]);
  }
  async function loadDashboard(session) {
    if (!session?.user || !supabaseClient) return;
    const user = session.user;
    const metadataName = user.user_metadata?.display_name?.trim();
    const fallbackName = user.email ? user.email.split("@")[0] : "Следователь";
    const displayName = metadataName || fallbackName;
    // Paint reliable Auth data immediately; profile and cloud saves load independently.
    $("playerName").textContent = displayName;
    $("avatarInitials").textContent = (displayName.trim().split(/\s+/).slice(0,2).map(part => part[0]).join("") || "⟡").toUpperCase();
    $("accountEmail").textContent = user.email || "";
    $("joinedDate").textContent = user.created_at
      ? new Date(user.created_at).toLocaleDateString("ru-RU",{day:"2-digit",month:"short",year:"numeric"})
      : "—";
    $("worldCount").textContent = "…";
    const recent = $("recentWorlds");
    recent.innerHTML = '<p class="dashboard-loading">Загружаем материалы архива…</p>';

    // Profile metadata is optional: Auth provides a safe fallback for name and registration date.
    withTimeout(
      supabaseClient.from("profiles").select("display_name,created_at").eq("id", user.id).maybeSingle(),
      7000, "Profile lookup"
    ).then(({data,error}) => {
      if (error) throw error;
      if (data?.display_name) $("playerName").textContent = data.display_name;
      if (data?.created_at) $("joinedDate").textContent = new Date(data.created_at).toLocaleDateString("ru-RU",{day:"2-digit",month:"short",year:"numeric"});
      if (data?.display_name) $("avatarInitials").textContent = data.display_name.trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase() || "⟡";
    }).catch(error => console.warn("Optional profile details unavailable:", error.message));

    try {
      const result = await withTimeout(
        supabaseClient.from("worlds")
          .select("world_id,title,world_data,updated_at")
          .eq("user_id", user.id)
          .order("updated_at", { ascending: false })
          .limit(3),
        9000, "Saved worlds lookup"
      );
      if (result.error) throw result.error;
      const worlds = result.data || [];
      $("worldCount").textContent = String(worlds.length);
      if (!worlds.length) {
        recent.innerHTML = '<div class="recent-empty"><p>Пока здесь нет сохранённых миров. Открой архив и начни первое расследование.</p><a href="index.html#cases">Выбрать историю ↗</a></div>';
      } else {
        recent.innerHTML = worlds.map(row => {
          const world = row.world_data || {};
          const title = row.title || world.title || "Без названия";
          const summary = world.summary || world.description || "Сохранённый мир из твоего архива.";
          const date = row.updated_at ? new Date(row.updated_at).toLocaleDateString("ru-RU",{day:"2-digit",month:"short"}) : "";
          return '<article class="recent-item"><small>СОХРАНЁННОЕ ДЕЛО · '+escapeHtml(date)+'</small><h4>'+escapeHtml(title)+'</h4><p>'+escapeHtml(summary)+'</p></article>';
        }).join("");
      }
    } catch (error) {
      $("worldCount").textContent = "—";
      const diagnostic = [
        error?.message,
        error?.code ? "Код: " + error.code : "",
        error?.details ? "Детали: " + error.details : "",
        error?.hint ? "Подсказка: " + error.hint : ""
      ].filter(Boolean).join("\n");
      console.error("Dashboard worlds unavailable:", {
        message: error?.message,
        code: error?.code,
        details: error?.details,
        hint: error?.hint,
        status: error?.status
      });
      recent.innerHTML = '<div class="recent-empty dashboard-error"><p>Не удалось загрузить сохранённые дела.</p><pre class="dashboard-error-details"></pre><p>Пришли этот текст — по нему определим точную причину.</p></div>';
      const details = recent.querySelector(".dashboard-error-details");
      if (details) details.textContent = diagnostic || "Неизвестная ошибка. Проверь консоль браузера.";
    }
  }
  async function checkOwnerDashboardAccess(session) {
    const link = $("ownerDashboardLink");
    if (!link) return;
    link.hidden = true;
    if (!session?.access_token || !session.user?.id) {
      ownerCheckUserId = null;
      return;
    }
    if (ownerCheckUserId === session.user.id) return;
    ownerCheckUserId = session.user.id;
    try {
      const response = await fetch("/api/admin-stats?access_only=1", {
        headers: { Authorization: "Bearer " + session.access_token },
        cache: "no-store"
      });
      if (response.ok && ownerCheckUserId === session.user.id) link.hidden = false;
    } catch (error) {
      console.warn("Owner dashboard access check unavailable:", error.message);
    }
  }
  function showSession(session) {
    const signedIn = !!session;
    $("authForms").hidden = signedIn;
    $("signedIn").hidden = !signedIn;
    if (session) {
      $("accountEmail").textContent = session.user.email || tr("Your account");
      checkOwnerDashboardAccess(session);
      loadDashboard(session);
    } else {
      ownerCheckUserId = null;
      const ownerLink = $("ownerDashboardLink");
      if (ownerLink) ownerLink.hidden = true;
    }
  }
  async function start() {
    try {
      if (!window.supabase || !window.supabase.createClient) throw new Error(tr("The account library could not load. Refresh the page and try again."));
      const response = await fetch("/api/config", { cache: "no-store" });
      const config = await response.json();
      if (!response.ok) throw new Error(config.error || tr("Account service is not configured yet."));
      supabaseClient = window.supabase.createClient(config.url, config.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" }
      });

      // Register the recovery listener BEFORE reading the session. Supabase may
      // emit PASSWORD_RECOVERY while processing the email callback during init.
      supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event === "PASSWORD_RECOVERY") enterRecoveryMode();
        else if (!recoveryMode) showSession(session);
        if (session) setTimeout(() => ensureProfile(session), 0);
      });

      const params = new URLSearchParams(location.search);
      if (params.get("error_description")) message(params.get("error_description"), true);
      const hashParams = new URLSearchParams(location.hash.replace(/^#/, ""));
      if (hashParams.get("type") === "recovery" || params.get("type") === "recovery") enterRecoveryMode();

      const { data, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      // Do not replace the password form if the recovery callback is being handled.
      if (!recoveryMode) showSession(data.session);
      if (data.session && !recoveryMode) ensureProfile(data.session);
    } catch (error) {
      message(error.message || tr("Could not connect to the account service."), true);
      $("submitButton").disabled = true;
    }
  }


  const togglePassword = $("togglePassword");
  if (togglePassword) {
    togglePassword.addEventListener("click", () => {
      const passwordInput = $("password");
      const showPassword = passwordInput.type === "password";
      passwordInput.type = showPassword ? "text" : "password";
      togglePassword.setAttribute("aria-pressed", String(showPassword));
      togglePassword.setAttribute("aria-label", showPassword ? "Скрыть пароль" : "Показать пароль");
      togglePassword.textContent = showPassword ? "Скрыть пароль" : "Показать пароль";
    });
  }

  document.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => setMode(button.dataset.tab)));
  $("authForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!supabaseClient) return message(tr("Account service is not ready. Refresh the page and try again."), true);
    const form = $("authForm");
    if (!form.reportValidity()) return;

    const email = $("email").value.trim();
    const password = $("password").value;
    const button = $("submitButton");
    button.disabled = true;

    try {
      if (recoveryMode) {
        message(tr("Updating your password…"));
        const { error } = await supabaseClient.auth.updateUser({ password });
        if (error) throw error;

        recoveryMode = false;
        history.replaceState(null, "", location.pathname);
        $("email").value = "";
        $("password").value = "";
        $("email").required = true;
        $("password").required = true;
        $("password").placeholder = "Не менее 8 символов";
        setVisible($("emailField"), true);
        setVisible(document.querySelector(".tabs"), true, "block");
        resetPasswordVisibility();
        setMode("signin");
        showSession(null);
        message(tr("Password updated. You can now sign in with your new password."));
        return;
      }

      message(mode === "signup" ? tr("Creating your account…") : tr("Signing in…"));
      if (mode === "signup") {
        const displayName = $("displayName").value.trim();
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: location.origin + "/account.html",
            data: { display_name: displayName }
          }
        });
        if (error) throw error;
        if (data.session) {
          if (data.user) {
            const { error: profileError } = await supabaseClient.from("profiles").upsert(
              { id: data.user.id, display_name: displayName || null },
              { onConflict: "id" }
            );
            if (profileError) console.warn("Profile creation deferred:", profileError.message);
          }
          showSession(data.session);
          await ensureProfile(data.session);
          message(tr("Account created. You are signed in."));
        } else {
          message(tr("Registration started. Check your email and confirm your address before signing in."));
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        showSession(data.session);
        await ensureProfile(data.session);
        message(tr("You are signed in."));
      }
    } catch (error) {
      message(error.message || tr("Something went wrong. Please try again."), true);
    } finally {
      button.disabled = false;
    }
  });

  $("forgotButton").addEventListener("click", async () => {
    if (!supabaseClient) return message(tr("Account service is not ready. Refresh the page and try again."), true);
    const emailInput = $("email");
    const email = emailInput.value.trim();
    if (!email) return message(tr("Enter your email address first."), true);
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    const button = $("forgotButton");
    button.disabled = true;
    try {
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: location.origin + "/account.html"
      });
      if (error) throw error;
      message(tr("If this email is registered, a password reset link will be sent."));
    } catch (error) {
      message(error.message || tr("Could not request a password reset."), true);
    } finally {
      button.disabled = false;
    }
  });

  $("signOutButton").addEventListener("click", async () => {
    if (!supabaseClient) return;
    const button = $("signOutButton");
    button.disabled = true;
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      showSession(null);
      setMode("signin");
      message(tr("You have signed out."));
    } catch (error) {
      message(error.message || tr("Could not sign out. Please try again."), true);
    } finally {
      button.disabled = false;
    }
  });

  const requestedMode = new URLSearchParams(location.search).get("mode");
  setMode(requestedMode === "signup" ? "signup" : "signin");
  start();
})();
