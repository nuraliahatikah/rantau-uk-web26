const fs = require("fs");
let html = fs.readFileSync("index.html", "utf8");
const pairs = [
  ['<p class="sec__kicker">01 · About</p>', '<p class="sec__kicker" data-bm="01 · Tentang">01 · About</p>'],
  ['<h2>What is Rantau UK?</h2>', '<h2 data-bm="Apakah Rantau UK?">What is Rantau UK?</h2>'],
  ['<p class="sec__kicker">02 · History</p>', '<p class="sec__kicker" data-bm="02 · Sejarah">02 · History</p>'],
  ['<h2>From a mailing list to a nationwide network, in 28 years.</h2>', '<h2 data-bm="Dari senarai mel kepada rangkaian serantau, dalam 28 tahun.">From a mailing list to a nationwide network, in 28 years.</h2>'],
  ['<p class="sec__kicker">03 · Vision &amp; Mission</p>', '<p class="sec__kicker" data-bm="03 · Visi &amp; Misi">03 · Vision &amp; Mission</p>'],
  ['<h2>What we\'re here for</h2>', '<h2 data-bm="Hala tuju kami">What we\'re here for</h2>'],
  ['<p class="sec__kicker">04 · Committee</p>', '<p class="sec__kicker" data-bm="04 · Jawatankuasa">04 · Committee</p>'],
  ['<h2>The people behind Rantau UK</h2>', '<h2 data-bm="Orang di sebalik Rantau UK">The people behind Rantau UK</h2>'],
  ['<p class="member__role">President</p>', '<p class="member__role" data-bm="Presiden">President</p>'],
  ['<p class="member__role">Vice President</p>', '<p class="member__role" data-bm="Naib Presiden">Vice President</p>'],
  ['<p class="member__role">Secretary-General</p>', '<p class="member__role" data-bm="Setiausaha Agung">Secretary-General</p>'],
  ['<p class="member__role">Treasurer</p>', '<p class="member__role" data-bm="Bendahari">Treasurer</p>'],
  ['<p class="member__role">Students &amp; Youth Director</p>', '<p class="member__role" data-bm="Pengarah Pelajar &amp; Belia">Students &amp; Youth Director</p>'],
  ['<p class="member__role">Welfare Director</p>', '<p class="member__role" data-bm="Pengarah Kebajikan">Welfare Director</p>'],
  ['<p class="member__role">Festival Director</p>', '<p class="member__role" data-bm="Pengarah Pesta">Festival Director</p>'],
  ['<p class="member__role">Partnerships &amp; Comms Director</p>', '<p class="member__role" data-bm="Pengarah Perkongsian &amp; Komunikasi">Partnerships &amp; Comms Director</p>'],
  ['<h3 class="prog__heading">Programme</h3>', '<h3 class="prog__heading" data-bm="Atur Cara">Programme</h3>'],
  ['<h3 class="prog__heading">Tickets</h3>', '<h3 class="prog__heading" data-bm="Tiket">Tickets</h3>'],
  ['<p class="sec__kicker">05 · Flagship event</p>', '<p class="sec__kicker" data-bm="05 · Acara utama">05 · Flagship event</p>'],
  ['<p class="sec__kicker">06 · Get involved</p>', '<p class="sec__kicker" data-bm="06 · Sertai kami">06 · Get involved</p>'],
  ['<h2>There\'s a seat at the table for you</h2>', '<h2 data-bm="Tempat untuk anda di meja kami">There\'s a seat at the table for you</h2>'],
  ['<p class="boarding__badge">Flagship event · 27th edition</p>', '<p class="boarding__badge" data-bm="Acara utama · Edisi ke-27">Flagship event · 27th edition</p>'],
  ['<p class="boarding__tag">A taste of all 13 states, in one London field.</p>', '<p class="boarding__tag" data-bm="Cita rasa 13 negeri, di satu padang London.">A taste of all 13 states, in one London field.</p>'],
  ['type="button">Saturday 12 June</button>', 'type="button" data-bm="Sabtu 12 Jun">Saturday 12 June</button>'],
  ['tabindex="-1">Sunday 13 June</button>', 'tabindex="-1" data-bm="Ahad 13 Jun">Sunday 13 June</button>'],
  ['data-buy="Early bird — £8">Get early-bird tickets</button>', 'data-buy="Early bird — £8" data-bm="Dapatkan tiket awal">Get early-bird tickets</button>'],
  ['href="#volunteer">Volunteer at the festival</a>', 'href="#volunteer" data-bm="Menjadi sukarelawan">Volunteer at the festival</a>'],
  ['href="#stalls">Apply for a stall</a>', 'href="#stalls" data-bm="Mohon gerai">Apply for a stall</a>'],
  ['<h3>Join Rantau UK — it\'s free</h3>', '<h3 data-bm="Sertai Rantau UK — percuma">Join Rantau UK — it\'s free</h3>'],
  ['type="submit">Join Rantau UK</button>', 'type="submit" data-bm="Sertai Rantau UK">Join Rantau UK</button>'],
  ['<p class="boarding__admit">Admit all</p>', '<p class="boarding__admit" data-bm="Laluan semua">Admit all</p>'],
  ['<span class="boarding__label">From</span>', '<span class="boarding__label" data-bm="Dari">From</span>'],
  ['<span class="boarding__label">To</span>', '<span class="boarding__label" data-bm="Ke">To</span>'],
  ['<span class="boarding__label">Dates</span>', '<span class="boarding__label" data-bm="Tarikh">Dates</span>'],
  ['<span class="boarding__label">Hours (UK time)</span>', '<span class="boarding__label" data-bm="Waktu (masa UK)">Hours (UK time)</span>'],
  ['<span class="boarding__label">Venue</span>', '<span class="boarding__label" data-bm="Lokasi">Venue</span>'],
  ['<span class="boarding__label">Countdown</span>', '<span class="boarding__label" data-bm="Kiraan detik">Countdown</span>'],
  ['<button class="modal__close" type="button" data-close aria-label="Close">×</button>', '<button class="modal__close" type="button" data-close aria-label="Close" data-bm="Tutup">×</button>'],
  ['<h3 id="tm-title">Get Festival Rantau tickets</h3>', '<h3 id="tm-title" data-bm="Dapatkan tiket Festival Rantau">Get Festival Rantau tickets</h3>'],
  ['<label for="jf-name">Full name</label>', '<label for="jf-name" data-bm="Nama penuh">Full name</label>'],
  ['<label for="jf-email">Email</label>', '<label for="jf-email" data-bm="E-mel">Email</label>'],
  ['<label for="jf-interest">I\'m interested in…</label>', '<label for="jf-interest" data-bm="Saya berminat untuk…">I\'m interested in…</label>'],
  ['<p class="sec__kicker">07 · FAQ</p>', '<p class="sec__kicker" data-bm="07 · Soalan">07 · FAQ</p>']
];
let count = 0;
const missing = [];
for (const [from, to] of pairs) {
  if (html.includes(from)) { html = html.split(from).join(to); count++; }
  else missing.push(from.slice(0, 60));
}
fs.writeFileSync("index.html", html);
console.log("applied", count, "of", pairs.length);
if (missing.length) console.log("NOT FOUND:\n" + missing.join("\n"));
