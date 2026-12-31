// Tests: extract the pure logic (question bank + scoring) from index.html and verify it.
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const m = html.match(/\/\* ===== Pure logic[\s\S]*?\/\* ===== End pure logic ===== \*\//);
if (!m) { console.error("pure logic block not found"); process.exit(1); }
eval(m[0]);
let pass = 0, fail = 0;
function ok(name, cond) {
  console.log((cond ? "PASS" : "FAIL") + " " + name);
  cond ? pass++ : fail++;
}
function eq(name, got, want) { ok(name + " = " + got, got === want); }

// ---- Question bank integrity ----
const problems = validateBank(QUESTIONS);
ok("bank validates clean (" + problems.join("; ") + ")", problems.length === 0);
ok("at least 40 questions (" + QUESTIONS.length + ")", QUESTIONS.length >= 40);
eq("exactly 7 categories", Object.keys(CATS).length, 7);
for (const c of ["hydro", "kick", "shutin", "kill", "choke", "bop", "barrier"]) {
  const n = QUESTIONS.filter(q => q.c === c).length;
  ok("category " + c + " has >=5 questions (" + n + ")", n >= 5);
}
ok("every question bilingual (en+ar)",
  QUESTIONS.every(q => q.q.en && q.q.ar && /[\u0600-\u06FF]/.test(q.q.ar)));
ok("every question has 4 options in both languages",
  QUESTIONS.every(q => q.o.en.length === 4 && q.o.ar.length === 4));
ok("every correct index in 0..3", QUESTIONS.every(q => q.a >= 0 && q.a <= 3));
ok("every explanation present in both languages",
  QUESTIONS.every(q => q.e.en.length >= 15 && q.e.ar.length >= 15));
ok("no duplicate questions",
  new Set(QUESTIONS.map(q => q.q.en)).size === QUESTIONS.length);
ok("answer positions are varied (not all same index)",
  new Set(QUESTIONS.map(q => q.a)).size >= 3);

// ---- Known well-control answers spot-check ----
const find = s => QUESTIONS.find(q => q.q.en.includes(s));
eq("hydrostatic 10ppg@10000ft answer", find("10.0 ppg mud at 10,000").o.en[find("10.0 ppg mud at 10,000").a], "5,200 psi");
eq("kill MW answer", find("SIDPP is 250").o.en[find("SIDPP is 250").a], "10.1 ppg");
eq("MAASP answer", find("MAASP").o.en[find("MAASP").a], "1,248 psi");
eq("ICP answer", find("initial circulating pressure").o.en[find("initial circulating pressure").a], "1,000 psi");
eq("FCP answer", find("final circulating pressure").o.en[find("final circulating pressure").a], "660 psi");

// ---- Scoring ----
eq("points: wrong answer", pointsFor(false, 3, 30, true), 0);
eq("points: correct, no streak, no timer", pointsFor(true, 0, 0, false), 100);
eq("points: correct, streak 3", pointsFor(true, 3, 0, false), 130);
eq("points: streak bonus capped at 5", pointsFor(true, 99, 0, false), 150);
eq("points: correct + 20s left on timer", pointsFor(true, 0, 20, true), 140);
eq("points: timer bonus never negative", pointsFor(true, 0, -5, true), 100);

// ---- Percent / pass / grade ----
eq("percent 25/25", percent(25, 25), 100);
eq("percent 0/25", percent(0, 25), 0);
eq("percent 18/25", percent(18, 25), 72);
eq("percent empty guard", percent(0, 0), 0);
ok("70% passes", isPass(70) === true);
ok("69% fails", isPass(69) === false);
eq("grade 95", gradeFor(95), "A");
eq("grade 70", gradeFor(70), "C");
eq("grade 40", gradeFor(40), "F");
eq("pass mark is 70", PASS_MARK, 70);
eq("exam size is 25", EXAM_QUESTIONS, 25);

// ---- Shuffle / exam pick ----
let seed = 42;
const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const sh = shuffle(QUESTIONS, rand);
eq("shuffle keeps all questions", sh.length, QUESTIONS.length);
ok("shuffle is a permutation",
  new Set(sh.map(q => q.q.en)).size === QUESTIONS.length);
const exam = pickExam(QUESTIONS, EXAM_QUESTIONS, rand);
eq("exam picks 25", exam.length, 25);
ok("exam questions unique", new Set(exam.map(q => q.q.en)).size === 25);
eq("exam pick capped at bank size", pickExam(QUESTIONS, 9999, rand).length, QUESTIONS.length);

// ---- Category stats ----
const stats = categoryStats([
  { c: "hydro", correct: true }, { c: "hydro", correct: false },
  { c: "bop", correct: true }, { c: "bop", correct: true }
]);
eq("stats hydro pct", stats.hydro.pct, 50);
eq("stats bop pct", stats.bop.pct, 100);
eq("stats bop total", stats.bop.total, 2);

// ---- Best score ----
const r1 = { pct: 80, points: 2000, mode: "exam", date: "2026-12-31" };
ok("first result is new best", updateBest(null, r1).isNew === true);
ok("lower pct is not new best",
  updateBest(r1, { pct: 72, points: 3000, mode: "exam", date: "2027-01-01" }).isNew === false);
ok("higher pct is new best",
  updateBest(r1, { pct: 88, points: 1000, mode: "practice", date: "2027-01-01" }).isNew === true);
ok("same pct, more points is new best",
  updateBest(r1, { pct: 80, points: 2100, mode: "exam", date: "2027-01-01" }).isNew === true);

// ---- Language parity ----
const enKeys = Object.keys(T.en).sort().join(",");
const arKeys = Object.keys(T.ar).sort().join(",");
ok("en/ar UI strings have identical keys", enKeys === arKeys);
ok("all UI strings non-empty in both languages",
  Object.keys(T.en).every(k => T.en[k].length > 0 && T.ar[k].length > 0));
ok("category names bilingual",
  Object.values(CATS).every(c => c.en && c.ar));

// ---- HTML features present ----
ok("RTL/LTR toggle in HTML", html.includes('document.documentElement.dir'));
ok("language persisted", html.includes("wct_lang"));
ok("best score persisted", html.includes("wct_best"));
ok("print stylesheet for certificate", html.includes("@media print"));
ok("certificate training-only disclaimer (en)", T.en.certDisc.includes("not an official IWCF"));
ok("certificate training-only disclaimer (ar)", T.ar.certDisc.includes("ليست شهادة IWCF رسمية"));
ok("no external resources (offline single file)",
  !/src="https?:|href="https?:/.test(html));
ok("mobile viewport set", html.includes("viewport-fit=cover"));

console.log("\n" + pass + "/" + (pass + fail) + " tests passed");
process.exit(fail ? 1 : 0);
