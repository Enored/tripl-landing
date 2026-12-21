import fs from "fs";
import path from "path";

const base = "C:/Users/ksenlk/OneDrive - IFS/Documents/PERSONAL/Tripl-website-clean/Tripl-website/css";
const tokens = fs.readFileSync(path.join(base, "tokens.css"), "utf8");
const baseCss = fs.readFileSync(path.join(base, "base.css"), "utf8");
const home = fs.readFileSync(path.join(base, "home.css"), "utf8");
const trip = fs.readFileSync(path.join(base, "trip.css"), "utf8");

function extract(css, startComment, endComment) {
  const s = css.indexOf(startComment);
  if (s < 0) return "";
  const e = endComment ? css.indexOf(endComment, s) : css.length;
  return css.slice(s, e < 0 ? css.length : e);
}

const tripsHome = extract(
  home,
  "/* ---------- Trips (tabs + cards) ---------- */",
  "/* ---------- Subscribe ---------- */"
);
const cohesion = extract(
  home,
  "/* ---------- Theme cohesion layer (colour only) ---------- */"
);
const cohesionLines = cohesion
  .split("\n")
  .filter(
    (l) =>
      /\.tab|\.card|\.carousel|\.trips/.test(l) ||
      l.includes("Theme cohesion") ||
      l.trim() === ""
  )
  .join("\n");

function prefixBlock(css, prefix) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const at = css.indexOf("@", i);
    const brace = css.indexOf("{", i);
    if (brace < 0) {
      out += css.slice(i);
      break;
    }
    const atKind = at >= 0 && at < brace ? css.slice(at, at + 12) : "";
    const isAt =
      atKind.startsWith("@media") ||
      atKind.startsWith("@keyframes") ||
      atKind.startsWith("@font-face") ||
      atKind.startsWith("@supports") ||
      atKind.startsWith("@prefers");
    if (isAt) {
      const name = css.slice(at, brace);
      let depth = 0;
      let j = brace;
      for (; j < css.length; j++) {
        if (css[j] === "{") depth++;
        else if (css[j] === "}") {
          depth--;
          if (depth === 0) {
            j++;
            break;
          }
        }
      }
      const inner = css.slice(brace + 1, j - 1);
      if (atKind.startsWith("@keyframes") || atKind.startsWith("@font-face")) {
        out += css.slice(i, j);
      } else {
        out += css.slice(i, at) + name + "{" + prefixBlock(inner, prefix) + "}";
      }
      i = j;
    } else {
      const sel = css.slice(i, brace).trim();
      let depth = 0;
      let j = brace;
      for (; j < css.length; j++) {
        if (css[j] === "{") depth++;
        else if (css[j] === "}") {
          depth--;
          if (depth === 0) {
            j++;
            break;
          }
        }
      }
      const body = css.slice(brace, j);
      if (!sel) {
        i = j;
        continue;
      }
      const prefixed = sel
        .split(",")
        .map((s) => {
          s = s.trim();
          if (!s) return s;
          if (
            s.startsWith(":root") ||
            s === "html" ||
            s === "body" ||
            s.startsWith("body ") ||
            s.startsWith("html ")
          )
            return prefix;
          if (s.startsWith(prefix)) return s;
          return prefix + " " + s;
        })
        .join(", ");
      out += prefixed + body;
      i = j;
    }
  }
  return out;
}

const prefix = ".tripl-clean";
const tokensScoped = tokens.replace(":root{", prefix + "{");
const combined = [baseCss, tripsHome, trip, cohesionLines].join("\n\n");
const scoped = prefixBlock(combined, prefix);
const extra = `
.tripl-clean { font-family: var(--font); color: var(--text); background: var(--bg); -webkit-font-smoothing: antialiased; }
.tripl-clean * { box-sizing: border-box; }
.tripl-clean ul, .tripl-clean ol { list-style: none; margin: 0; padding: 0; }
.tripl-clean a { color: inherit; text-decoration: none; }
.tripl-clean svg { display: block; }
.tripl-clean button, .tripl-clean input, .tripl-clean select, .tripl-clean textarea { font: inherit; color: inherit; }
.tripl-clean [hidden] { display: none !important; }
.tripl-clean .container { width: 100%; max-width: calc(var(--container) + 2*var(--pad)); margin-inline: auto; padding-inline: var(--pad); }
.tripl-clean h1, .tripl-clean h2, .tripl-clean h3 { font-weight: 700; line-height: var(--lh-snug); letter-spacing: -.015em; color: var(--text); }
.tripl-clean .trips { background: #fff; }
.tripl-clean .tp-title { font-size: var(--fs-h1); }
.tripl-clean img { max-width: 100%; }
`;
const out =
  "/* Auto-generated scoped Tripl-clean styles */\n@import url(\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap\");\n" +
  extra +
  tokensScoped +
  "\n" +
  scoped;
const dest =
  "C:/Users/ksenlk/OneDrive - IFS/Documents/PERSONAL/tripl-landing/src/styles/tripl-clean.css";
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, out);
console.log("css bytes", out.length);
