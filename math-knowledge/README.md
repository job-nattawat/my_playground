# math-knowledge

A static site for math tutoring notes, topic outlines, and quick formula reference. No build step.

## Preview locally

```bash
cd math-knowledge
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

```
index.html              # Main site
styles.css              # Layout and theme
script.js               # Light/dark theme toggle
topics/algebra.html       # Algebra
topics/geometry.html      # Geometry
topics/trigonometry.html  # Trigonometry
topics/calculus.html      # Calculus
topics/statistics.html    # Statistics & probability
```

## Writing math (LaTeX)

Put LaTeX inside a `<span class="math">` for inline math, or add `math-block` for centered display:

```html
<span class="math">\frac{a}{b}</span>
<span class="math math-block">x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}</span>
<span class="math">\lim\limits_{x \to 0} \frac{\sin x}{x}</span>
```

KaTeX renders on page load via `math.js`. Use `\lim\limits_{x \to a}` (or write `\lim_{x \to a}` — `math.js` adds `\limits` automatically) so the variable sits **under** lim, not beside it.
