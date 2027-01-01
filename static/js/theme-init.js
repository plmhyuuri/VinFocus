/* Runs before first paint so the saved theme and language apply without a flash. */
(function () {
  var mode = "auto";
  var lang = "en";
  try {
    var consent = localStorage.getItem("storage_consent");
    var store = consent === "true" ? localStorage : sessionStorage;
    mode = store.getItem("theme") || localStorage.getItem("theme") || sessionStorage.getItem("theme") || "auto";
    lang = store.getItem("language") || localStorage.getItem("language") || sessionStorage.getItem("language") || "en";
  } catch (error) {
    /* storage unavailable — keep defaults */
  }
  if (mode !== "light" && mode !== "dark") mode = "auto";
  var systemLight = false;
  try {
    systemLight = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
  } catch (error) {
    /* matchMedia unavailable */
  }
  var resolved = mode === "auto" ? (systemLight ? "light" : "dark") : mode;
  document.documentElement.setAttribute("data-theme-mode", mode);
  document.documentElement.setAttribute("data-theme", resolved);
  if (lang === "vi") document.documentElement.lang = "vi";
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", resolved === "light" ? "#f5f5f5" : "#0d0d0d");
})();
