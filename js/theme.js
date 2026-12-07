(() => {
  const preferenceKey = "portfolio-theme";
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  try {
    const savedTheme = window.localStorage.getItem(preferenceKey);
    if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }

  document.documentElement.dataset.theme = theme;
})();
