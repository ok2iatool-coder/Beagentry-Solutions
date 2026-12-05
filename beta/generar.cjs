// BETA PRIVADA de Marketing System.
//   node beta/generar.cjs <url-del-instalador> [numero-de-codigos]
// Crea códigos BETA-XXXX-XXXX, guarda la lista en el escritorio (PRIVADA, fuera
// del repositorio) y genera docs/beta/index.html con el enlace de descarga cifrado
// con cada código. Con 0 códigos la página ya no desbloquea nada (beta cerrada).
// OJO: regenerar invalida todos los códigos anteriores.
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [, , url, n = "30"] = process.argv;
if (!/^https:\/\//.test(url ?? "")) throw new Error("Uso: node beta/generar.cjs <url-del-instalador> [numero]");
const ALF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin 0/O ni 1/I
const grupo = () => Array.from(crypto.randomBytes(4), (b) => ALF[b % ALF.length]).join("");
const ITER = 60000;

const codigos = [], cifrados = [];
for (let i = 0; i < Number(n); i++) {
  const codigo = `BETA-${grupo()}-${grupo()}`;
  const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(codigo, salt, ITER, 32, "sha256");
  const c = crypto.createCipheriv("aes-256-gcm", key, iv);
  const datos = Buffer.concat([c.update(url, "utf8"), c.final(), c.getAuthTag()]); // WebCrypto espera el tag al final
  codigos.push(codigo);
  cifrados.push({ s: salt.toString("base64"), i: iv.toString("base64"), c: datos.toString("base64") });
}

const carpeta = path.join(os.homedir(), "Desktop", "Beagentry", "Beagentry beta");
fs.mkdirSync(carpeta, { recursive: true });
const lista = path.join(carpeta, "Codigos beta testers.txt");
fs.writeFileSync(lista, [
  "CÓDIGOS DE BETA TESTER · Beagentry Marketing System",
  "PRIVADO: no publiques esta lista. Da UN código a cada persona que apruebes y apunta a quién.",
  "Se canjean en https://beagentry.com/beta/",
  "",
  ...codigos.map((c, i) => `${String(i + 1).padStart(2, "0")}. ${c}    → dado a: ________________`),
  "",
].join("\r\n"));

const raiz = path.join(__dirname, "..");
const discord = fs.readFileSync(path.join(raiz, "docs/proximamente/index.html"), "utf8").match(/<path d="(M20\.317[^"]+)"/)[1];
// La misma beta en español (docs/beta/) y en inglés (docs/en/beta/), con los mismos cifrados.
for (const [plantilla, salida] of [["plantilla.html", "docs/beta/index.html"], ["plantilla.en.html", "docs/en/beta/index.html"]]) {
  const html = fs.readFileSync(path.join(__dirname, plantilla), "utf8")
    .replace("__DISCORD__", discord)
    .replace("__CIFRADOS__", JSON.stringify({ iter: ITER, cifrados }));
  fs.mkdirSync(path.dirname(path.join(raiz, salida)), { recursive: true });
  fs.writeFileSync(path.join(raiz, salida), html);
}
console.log(`${codigos.length} códigos en ${lista}\ndocs/beta/index.html generado\ndocs/en/beta/index.html generado`);
