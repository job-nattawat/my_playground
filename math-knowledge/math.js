/** Render LaTeX inside elements with class "math" (optional "math-block" for display mode). */
function renderAllMath() {
  if (typeof katex === "undefined") return;

  document.querySelectorAll(".math").forEach((el) => {
    let tex = el.textContent.trim();
    if (!tex) return;

    // Put x→a under "lim" (not as a side subscript) in inline math
    tex = tex.replace(/\\lim_\{/g, "\\lim\\limits_{");

    katex.render(tex, el, {
      displayMode: el.classList.contains("math-block"),
      throwOnError: false,
      strict: "ignore",
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderAllMath);
} else {
  renderAllMath();
}
