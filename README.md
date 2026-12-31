# 🎓 Well Control Exam Trainer — مدرب امتحان السيطرة على البئر

![License](https://img.shields.io/badge/license-MIT-gold)
![Single file](https://img.shields.io/badge/single--file-HTML-black)
![Questions](https://img.shields.io/badge/questions-48-blue)
![Tests](https://img.shields.io/badge/tests-61%2F61-brightgreen)
![Arabic](https://img.shields.io/badge/lang-العربية%20%7C%20English-blue)
![Offline](https://img.shields.io/badge/offline-100%25-success)

**مدرب امتحان سيطرة على البئر مجاني ومفتوح المصدر** بأسئلة تدريبية أصلية بأسلوب IWCF، يعمل بملف HTML واحد دون خادم أو تثبيت أو إنترنت — افتحه على الآيفون أو أي متصفح وابدأ التدريب.

A **free, open-source well control exam trainer** with original IWCF-style practice questions, in a single HTML file — no server, no install, no internet needed. Open it on iPhone or any browser and train.

## الميزات | Features

| | |
|---|---|
| 🎯 وضع تدريب | اختر فئة وتعلّم على راحتك، مع شرح بعد كل إجابة |
| 🏆 امتحان كامل | 25 سؤالاً مخلوطاً من كل الفئات، نسبة النجاح 70% |
| 📚 48 سؤالاً أصلياً | مكتوبة خصيصاً لهذا المدرب — ليست منسوخة من أي بنك أسئلة |
| 💡 شرح فوري | تفسير واضح بعد كل إجابة، بالعربي والإنجليزي |
| ⭐ أسلوب لعبة | نقاط + مكافأة سلسلة إجابات صحيحة 🔥 + مكافأة سرعة |
| ⏱️ مؤقت اختياري | 60 ثانية لكل سؤال مع شريط عدّ تنازلي |
| 📊 نتيجة مفصلة | نسبة نجاح، تقدير A–F، أداء حسب الفئة، ومراجعة الأخطاء |
| 🎓 شهادة تدريبية | باسمك، قابلة للطباعة / حفظ PDF (تدريبية فقط — ليست رسمية) |
| 🌐 عربي / English | واجهة وأسئلة كاملة RTL/LTR بزر تبديل واحد |
| 💾 حفظ محلي | أفضل نتيجة ونقاط محفوظة على جهازك (localStorage) |
| 📱 آيفون أولاً | تصميم أسود وذهبي مريح للعين، متجاوب دون قص، يعمل دون إنترنت |

| | |
|---|---|
| 🎯 Practice mode | Pick a category, learn at your pace, explanation after every answer |
| 🏆 Full exam | 25 mixed questions from all categories, 70% pass mark |
| 📚 48 original questions | Written for this trainer — not copied from any question bank |
| 💡 Instant explanations | Clear reasoning after every answer, in Arabic and English |
| ⭐ Game style | Points + correct-answer streak bonus 🔥 + speed bonus |
| ⏱️ Optional timer | 60 seconds per question with a countdown bar |
| 📊 Detailed result | Pass percentage, A–F grade, per-category breakdown, mistake review |
| 🎓 Training certificate | With your name, printable / save as PDF (training only — not official) |
| 🌐 Arabic / English | Full RTL/LTR interface and questions, one toggle button |
| 💾 Local saving | Best result and points stored on your device (localStorage) |
| 📱 iPhone first | Eye-friendly black & gold, responsive with no clipping, works offline |

## فئات الأسئلة | Question categories

| الفئة | Category | الأسئلة |
|---|---|---|
| الهيدروستاتيك | Hydrostatics | 7 |
| كشف الكيك | Kick Detection | 7 |
| الإغلاق | Shut-In | 7 |
| طرق القتل | Kill Methods | 7 |
| عمليات الچوك | Choke Operations | 6 |
| معدات الـBOP | BOP Equipment | 7 |
| حواجز البئر | Well Barriers | 7 |
| **المجموع** | **Total** | **48** |

أمثلة على الحسابات المشمولة: الضغط الهيدروستاتيكي، وزن طين القتل، MAASP، ضغط التدوير الابتدائي والنهائي (ICP/FCP).

Calculation topics covered include hydrostatic pressure, kill mud weight, MAASP, and initial/final circulating pressures (ICP/FCP).

## نظام النقاط | Scoring

| الحدث | Event | النقاط |
|---|---|---|
| إجابة صحيحة | Correct answer | 100 |
| سلسلة إجابات صحيحة | Correct streak | +10 لكل إجابة متتالية (حتى +50) |
| مكافأة سرعة (مع المؤقت) | Speed bonus (timer on) | +2 لكل ثانية متبقية |
| إجابة خاطئة / انتهاء الوقت | Wrong / timeout | 0 |

نسبة النجاح في الامتحان الكامل: **70%** فأكثر. التقدير: A ‏(90%+)، B ‏(80%+)، C ‏(70%+)، D ‏(50%+)، F دون ذلك.

Full-exam pass mark: **70%** or above. Grades: A (90%+), B (80%+), C (70%+), D (50%+), F below that.

## التشغيل | Run

افتح `index.html` مباشرة في المتصفح — هذا كل شيء. أو اختيارياً:

Open `index.html` directly in your browser — that's it. Optionally:

```bash
npx serve .    # local server (not required)
node test.js   # run the test suite: 61/61
```

## الاختبارات | Tests

`node test.js` يتحقق من: سلامة بنك الأسئلة (48 سؤالاً، 7 فئات، 4 خيارات وشرح باللغتين لكل سؤال)، صحة إجابات حسابية معروفة (هيدروستاتيك، وزن قتل، MAASP، ICP/FCP)، حساب النقاط والسلسلة ومكافأة السرعة، نسبة النجاح وحدّ الـ70%، الخلط واختيار أسئلة الامتحان، إحصائيات الفئات، حفظ أفضل نتيجة، تطابق نصوص اللغتين، ووجود تنبيه الشهادة التدريبية وعدم وجود أي موارد خارجية.

`node test.js` verifies: question-bank integrity (48 questions, 7 categories, 4 options and bilingual explanations each), known calculation answers (hydrostatics, kill weight, MAASP, ICP/FCP), points/streak/speed-bonus scoring, pass percentage and the 70% boundary, shuffling and exam picking, category statistics, best-score saving, Arabic/English string parity, the training-certificate disclaimer, and zero external resources.

## بنية المشروع | Project structure

```
well-control-exam-trainer/
├── index.html    # the whole app — UI, styles, 48 bilingual questions, game logic
├── test.js       # Node test suite (61 tests, extracts pure logic from index.html)
├── package.json
├── LICENSE       # MIT
└── README.md
```

## تنبيه مهم | Important disclaimer

> ⚠️ **هذا أداة تدريب فقط.** كل الأسئلة أصلية ومكتوبة للتدريب بأسلوب امتحانات السيطرة على البئر، والتطبيق غير تابع لـIWCF ولا معتمد منها. الشهادة القابلة للطباعة **شهادة تدريبية فقط** — ليست شهادة IWCF رسمية ولا تخوّل صاحبها القيام بمهام السيطرة على البئر. التزم دائماً بإجراءات السيطرة على البئر الخاصة بشركتك في موقع الحفر.

> ⚠️ **This is a training tool only.** All questions are original and written for practice in the style of well-control exams; the app is not affiliated with or endorsed by IWCF. The printable certificate is a **training certificate only** — not an official IWCF certificate, and it does not qualify the holder for well-control duties. Always follow your company well-control procedures on the rig.

## الترخيص | License

[MIT](LICENSE) — استخدمه وشاركه وطوّره بحرية. Use it, share it, and build on it freely.
