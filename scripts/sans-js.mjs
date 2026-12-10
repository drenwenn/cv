// Après `next build` : retire le JavaScript des pages HTML exportées dans out/.
// Le CV est 100 % statique (aucune interactivité), le HTML suffit : 0 Ko de JS envoyé.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function pagesHtml(dossier) {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((f) =>
    f.isDirectory()
      ? pagesHtml(join(dossier, f.name))
      : f.name.endsWith(".html")
        ? [join(dossier, f.name)]
        : [],
  );
}

for (const fichier of pagesHtml("out")) {
  const html = readFileSync(fichier, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link\b[^>]*\bas="script"[^>]*>/g, "")
    // <div hidden> vide ajouté par Next.js : inutile sur un site statique (un élément HTML en moins).
    .replace(/<div hidden="">(<!--[^>]*-->)*<\/div>/g, "");
  writeFileSync(fichier, html);
  console.log(`JS retiré : ${fichier}`);
}
