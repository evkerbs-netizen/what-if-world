(function(){
  const KEY = "wiw_selected_world_v1";
  const $ = (id) => document.getElementById(id);
  const escapeText = (value) => String(value ?? "");
  const toast = (message) => {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("show");
    window.setTimeout(() => el.classList.remove("show"), 2200);
  };

  let world = null;
  try {
    world = JSON.parse(sessionStorage.getItem(KEY) || "null");
  } catch (_) {
    world = null;
  }

  if (!world || !world.title) {
    $("emptyState").hidden = false;
    return;
  }

  $("worldContent").hidden = false;
  const setText = (id, value, fallback) => {
    $(id).textContent = escapeText(value || fallback || "Not specified in this scenario.");
  };
  setText("worldLabel", "WORLD " + (world.label || "A") + " · " + (world.mode || "HYBRID"));
  setText("worldTitle", world.title);
  setText("worldSummary", world.summary);
  setText("worldOpportunity", world.opportunity);
  setText("worldRisk", world.risk);
  setText("worldConfidence", world.confidence, "Not specified");
  setText("year1", world.year1);
  setText("year3", world.year3);
  setText("year5", world.year5);
  setText("year10", world.year10);
  setText("createdLabel", world.createdAt ? new Date(world.createdAt).toLocaleDateString() : "NEW REALITY");

  $("saveWorld").addEventListener("click", function(){
    try {
      const saved = JSON.parse(localStorage.getItem("wiw_saved_worlds_v1") || "[]");
      const id = world.id || (world.id = "world-" + Date.now());
      if (!saved.some(item => item.id === id)) {
        saved.unshift(world);
        localStorage.setItem("wiw_saved_worlds_v1", JSON.stringify(saved.slice(0, 50)));
      }
      toast("World saved on this device.");
    } catch (_) {
      toast("Could not save this world on this device.");
    }
  });
})();