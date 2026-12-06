export const THEME_KEY = "theme";
export const THEME_COLORS = { light: "#f7f4ee", dark: "#1c1b19" };

// Runs in <head> before first paint so a saved dark theme never flashes white.
export const themeInitScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
