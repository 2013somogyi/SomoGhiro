// Gera os ícones do web app e a imagem de compartilhamento (Open Graph)
// a partir dos arquivos .b64 em img-src/.
//
// Os binários ficam versionados em base64 porque o conector do GitHub
// usado para publicar este projeto só envia arquivos de texto UTF-8.
// Ícone do SomoGhiro Audit (prancheta, check e lupa) na paleta
// azul-marinho/azul do app, nos tamanhos padrão:
// favicon 32x32, apple-touch-icon 180x180, PWA 192x192 e 512x512,
// maskable 512x512 e og-image 1200x630.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "img-src");
const outDir = join(root, "img");

mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(srcDir)) {
  if (!file.endsWith(".b64")) continue;
  const name = file.slice(0, -".b64".length);
  const data = Buffer.from(readFileSync(join(srcDir, file), "utf8").replace(/\s/g, ""), "base64");
  writeFileSync(join(outDir, name), data);
  console.log(`img/${name} (${data.length} bytes)`);
}
