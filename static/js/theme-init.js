/* Runs before first paint so the saved theme and language apply without a flash. */
(function () {
  var theme = "dark";
  var lang = "en";
  try {
    var consent = localStorage.getItem("storage_consent");
    var store = consent === "true" ? localStorage : sessionStorage;
    theme = store.getItem("theme") || localStorage.getItem("theme") || sessionStorage.getItem("theme") || "dark";
    lang = store.getItem("language") || localStorage.getItem("language") || sessionStorage.getItem("language") || "en";
  } catch (error) {
    /* storage unavailable — keep defaults */
  }
  document.documentElement.setAttribute("data-theme", theme === "light" ? "light" : "dark");
  if (lang === "vi") document.documentElement.lang = "vi";
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f5f5f5" : "#0d0d0d");
})();
