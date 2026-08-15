/* ============================================================
   ✏️ عدّل من هنا فقط
   ============================================================ */

// اسم البنت
var NAME = "مريم";

// الأسئلة: تكدر تزيد أو تنقص أسئلة من هاي القائمة
// text  = نص السؤال (تكدر تستخدم <br /> لسطر جديد)
// yes   = نص زر الموافقة
// no    = نص زر الرفض (هذا الزر يهرب دائماً)
// tease = الجملة اللي تطلع إذا حاولت تضغط "لا" أكثر من مرتين
var QUESTIONS = [
  {
    text: "شلونج أميرتي {name}؟<br />تحبيني لو لا؟",
    yes: "أكيد احبك",
    no: "لا",
    tease: 'ما ينفع تضغطين "لا" 😌',
  },
  {
    text: "انتي احلى بنية بلدنية؟😛",
    yes: "اكيد قابل شنو",
    no: "لا",
    tease: 'ما ينفع تضغطين "لا" 😌',
  },
  {
    text: "ماكو غيرج يستاهل الدلال وكل شي حلو بلدنية",
    yes: "اي والله ماكو",
    no: "لا طبعا اكو",
    tease: 'ما ينفع تضغطين "لا" 😌',
  },
  {
    text: "اخر سؤال، اجيبلج كندر؟",
    yes: "نعم ♡",
    no: "لا",
    tease: 'ما ينفع تضغطين "لا" 😌',
  },
];

// الرسالة الأخيرة
var FINAL_TITLE = "كنت متأكد ❤️";
var FINAL_TEXT =
  "انتي احلى بنية بلعالم ماكو غيرج يستاهل وانشاء كل الخير والسلامة" +
  "وهذا أحلى موقع لعيونج ❤️.❤️.❤️";

/* ============================================================
   من هنا وطالع ما تحتاج تعدل شي
   ============================================================ */

function fill(str) {
  return String(str).replace(/\{name\}/g, NAME);
}

document.querySelectorAll(".name").forEach(function (el) {
  el.textContent = NAME;
});

var envelopeBtn = document.getElementById("envelopeBtn");
var askStage = document.getElementById("askStage");
var yesStage = document.getElementById("yesStage");
var questionEl = document.getElementById("questionText");
var yesBtn = document.getElementById("yesBtn");
var noBtn = document.getElementById("noBtn");
var teaseMsg = document.getElementById("teaseMsg");
var restartBtn = document.getElementById("restartBtn");
var song = document.getElementById("song");
var finalTitle = document.getElementById("finalTitle");
var finalText = document.getElementById("finalText");

var dodges = 0;
var index = 0;

finalTitle.textContent = fill(FINAL_TITLE);
finalText.textContent = fill(FINAL_TEXT);

function show(stage) {
  envelopeBtn.classList.toggle("hidden", stage !== "closed");
  askStage.classList.toggle("hidden", stage !== "asking");
  yesStage.classList.toggle("hidden", stage !== "yes");
}

function resetButtons() {
  dodges = 0;
  noBtn.style.transform = "translate(0px, 0px)";
  yesBtn.style.transform = "scale(1)";
  teaseMsg.classList.add("hidden");
}

function renderQuestion() {
  var q = QUESTIONS[index];
  questionEl.innerHTML = fill(q.text);
  yesBtn.textContent = q.yes;
  noBtn.textContent = q.no;
  teaseMsg.textContent = fill(q.tease || "");
  resetButtons();
}

// تشغيل الأغنية تلقائياً (بدون أزرار)
function playSong() {
  if (!song) return;
  var p = song.play();
  if (p && p.catch) p.catch(function () {});
}
playSong();
document.addEventListener("click", playSong, { once: true });
document.addEventListener("touchstart", playSong, { once: true });

envelopeBtn.addEventListener("click", function () {
  index = 0;
  renderQuestion();
  show("asking");
  playSong();
});

function dodge() {
  dodges++;
  var x = (Math.random() - 0.5) * 220;
  var y = (Math.random() - 0.5) * 160;
  noBtn.style.transform = "translate(" + x + "px, " + y + "px)";
  var scale = 1 + Math.min(dodges, 6) * 0.18;
  yesBtn.style.transform = "scale(" + scale + ")";
  teaseMsg.classList.toggle("hidden", dodges <= 2);
}

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("click", dodge);

yesBtn.addEventListener("click", function () {
  if (index < QUESTIONS.length - 1) {
    index++;
    renderQuestion();
  } else {
    show("yes");
  }
});

restartBtn.addEventListener("click", function () {
  index = 0;
  renderQuestion();
  show("closed");
});

renderQuestion();
show("closed");
