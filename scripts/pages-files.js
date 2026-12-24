// GitHub Pages serves 404.html for unknown paths, which lets direct links open.
const fs = require("fs");

fs.copyFileSync("build/index.html", "build/404.html");
fs.writeFileSync("build/.nojekyll", "");
