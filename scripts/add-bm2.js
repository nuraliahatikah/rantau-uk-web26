const fs = require("fs");
let html = fs.readFileSync("index.html", "utf8");
const pairs = [
  ['<h3>Our vision</h3>', '<h3 data-bm="Visi kami">Our vision</h3>'],
  ['<h3>Our mission</h3>', '<h3 data-bm="Misi kami">Our mission</h3>'],
  ['<h3 class="values__title">Our values</h3>', '<h3 class="values__title" data-bm="Nilai kami">Our values</h3>'],
  ['<summary>Is Festival Rantau only for Malaysians?</summary>', '<summary data-bm="Adakah Festival Rantau untuk orang Malaysia sahaja?">Is Festival Rantau only for Malaysians?</summary>'],
  ['<summary>Do I need a ticket for the Pasar Malam?</summary>', '<summary data-bm="Perlukah tiket untuk Pasar Malam?">Do I need a ticket for the Pasar Malam?</summary>'],
  ['<summary>Is the food halal?</summary>', '<summary data-bm="Adakah makanannya halal?">Is the food halal?</summary>'],
  ['<summary>How do I volunteer or get a stall?</summary>', '<summary data-bm="Bagaimana menjadi sukarelawan atau mendapat gerai?">How do I volunteer or get a stall?</summary>'],
  ['<summary>Can I join Rantau UK if I just moved to the UK?</summary>', '<summary data-bm="Bolehkah saya sertai Rantau UK jika baru tiba di UK?">Can I join Rantau UK if I just moved to the UK?</summary>'],
  ['<strong>Sat 12 – Sun 13 June 2027</strong>', '<strong data-bm="Sabtu 12 – Ahad 13 Jun 2027">Sat 12 – Sun 13 June 2027</strong>'],
  ['<p class="hero__kicker">Malaysian Diaspora Network UK · est. 1998 · volunteer-run</p>', '<p class="hero__kicker" data-bm="Rangkaian Anak Rantau Malaysia UK · ditubuhkan 1998 · dikendalikan sukarelawan">Malaysian Diaspora Network UK · est. 1998 · volunteer-run</p>']
];
let count = 0;
for (const [from, to] of pairs) {
  if (html.includes(from)) { html = html.split(from).join(to); count++; }
  else console.log("NOT FOUND:", from.slice(0, 60));
}
fs.writeFileSync("index.html", html);
console.log("applied", count, "of", pairs.length);
