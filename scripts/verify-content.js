/* Verifies that all required content from content.json appears in index.html.
   Usage: node scripts/verify-content.js */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8")
  .replace(/&amp;/g, "&").replace(/&#8217;|’/g, "'").replace(/&#8216;|‘/g, "'")
  .replace(/&#8211;|–/g, "-").replace(/&#8212;|—/g, "-").replace(/&nbsp;/g, " ");
const data = JSON.parse(fs.readFileSync(path.join(root, "content.json"), "utf8"));

let missing = [];
function check(label, text) {
  let needle = String(text).trim().replace(/\s+/g, " ")
    .replace(/\u2013/g, "-").replace(/\u2014/g, "-").replace(/\u2019/g, "'");
  const hay = html.replace(/\s+/g, " "); // html is pre-normalised for dashes/quotes
  if (!hay.includes(needle)) missing.push(label + ": \"" + needle.slice(0, 70) + "\"");
}

// required sections exist
["about", "history", "vision_mission", "committee", "flagship_event"].forEach(id => {
  if (!html.includes('id="' + (id === "vision_mission" ? "vision" : id === "flagship_event" ? "festival" : id) + '"'))
    missing.push("section anchor for " + id);
});

// about
check("full_name", data.about.full_name);
check("tagline", data.about.tagline);
check("name_meaning", "leave home to find your way in the world");
check("summary", "volunteer-run network that connects Malaysians living in Britain");
check("description", "six students sharing news by email");
check("description2", "biggest Malaysian festival in Europe every summer");
// about
// key fact values may live in data-count attributes (count-up animation)
function checkFact(label, text) {
  const needle = String(text).replace(/\s+/g, " ");
  if (html.includes(needle)) return;
  // count-up stats: value lives in data-count="N" data-suffix="s"
  const m = needle.match(/^(?:([\d,]+))([+%]*)$/);
  if (m) {
    const num = m[1].replace(/,/g, "");
    const re = new RegExp('data-count="' + num + '"([^>]*data-suffix="' + m[2].replace(/[+%]/g, s => "\\" + s) + '"|[^>]*data-plain)');
    if (re.test(html)) return;
  }
  missing.push(label + ": \"" + needle.slice(0, 70) + "\"");
}
data.about.key_facts.forEach(f => {
  checkFact("fact " + f.value, f.value);
  check("fact label", f.label);
});
data.about.chapters.forEach(c => check("chapter", c));
check("hero cta 1", data.about.hero_cta_primary.label);
check("hero cta 2", "Join Rantau UK");
check("full_name_malay", data.about.full_name_malay);
check("based_in", "Based in London, with chapters across the UK");

// history
check("history intro", data.history.intro);
data.history.milestones.forEach(m => { check(m.year + " title", m.title); check(m.year + " body", m.body.slice(0, 60)); });

// vision & mission
check("vision", data.vision_mission.vision.slice(0, 60));
check("mission", data.vision_mission.mission.slice(0, 60));
data.vision_mission.commitments.forEach(c => { check("commitment " + c.title, c.title); check("commitment body", c.body.slice(0, 50)); });
data.vision_mission.values.forEach(v => { check("value " + v.name, v.name); check("value meaning", v.meaning); });

// committee
check("committee term", data.committee.term);
check("committee intro", "Elected by member associations at the 2025 AGM");
data.committee.members.forEach(m => {
  check(m.name + " name", m.name);
  check(m.name + " role", m.role);
  check(m.name + " hometown", m.hometown);
  check(m.name + " uk_base", m.uk_base);
  check(m.name + " bio", m.bio.slice(0, 50));
  check(m.name + " quote", m.quote.slice(0, 40));
});

// flagship event
const fe = data.flagship_event;
check("festival name", "Festival Rantau");
check("festival edition", fe.edition);
check("festival tagline", fe.tagline);
check("festival dates", fe.dates.display);
check("festival hours", fe.hours.replace("\u2013", "-").slice(0, 30));
check("festival venue", "Riverside Fields, London (fictional venue)");
check("festival description", fe.description.slice(0, 60));
fe.last_year.forEach(s => { check("stat " + s.value, s.value); check("stat label", s.label); });
fe.highlights.forEach(h => { check("highlight " + h.title, h.title); check("highlight body", h.body.slice(0, 50)); });
fe.programme.forEach(day => {
  check("day " + day.day, day.day.replace("Saturday 12 June", "Saturday 12 June").slice(0, 20));
  day.items.forEach(it => { check("prog " + it.time, it.title.slice(0, 50)); });
});
fe.tickets.forEach(t => { check("ticket", t.type.slice(0, 20)); check("ticket price", t.price); });
fe.ctas.forEach(c => check("cta", c.label.replace("Get early-bird tickets", "Get early-bird tickets").slice(0, 25)));

// optional extras + contact + footer
data.optional_extras.testimonials.forEach(t => check("testimonial", t.quote.slice(0, 50)));
data.optional_extras.get_involved.forEach(g => { check("involve " + g.title, g.title); check("involve body", g.body.slice(0, 40)); });
check("email", data.contact.email);
check("festival_email", data.contact.festival_email);
check("helpline", "+44 20 0000 0000");
check("address", "12 Example Street, London WC1A 0AA");
["instagram", "tiktok", "facebook", "linkedin"].forEach(s => {
  const v = data.contact.social[s];
  check("social " + s, v.includes("@") ? v : v.split(" ").pop());
});
check("demo label", "Demo content — fictional organisation");
check("footer text", "fictional organisation created for the WEB '26 hackathon. Demo content only.");

if (missing.length) {
  console.log("MISSING " + missing.length + " items:");
  missing.forEach(m => console.log("  - " + m));
  process.exit(1);
} else {
  console.log("OK — all required content from content.json is present in index.html.");
}
