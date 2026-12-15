// ===================== 1. Landmarks =====================

const landmarks = [
  {
    name: "بلدة الخبراء التراثية",
    kind: "تراث عمراني",
    image: "images/place-heritage-town.jpg",
    alt: "رسم توضيحي لساحة سوق دائرية تحيط بها دكاكين طينية نجدية",
    summary: "بلدة طينية على الضفة الشمالية لوادي الرمة، عمرها آل عفالق سنة 1140هـ وعُرفت قديماً بخبراء السدر. تلتقي شوارعها الأربعة في «المجلس»، ساحة السوق الدائرية، ويحيط بها سور وأبراج مراقبة. رُمّمت بعد أن هجرها أهلها، وتُقام فيها اليوم فعاليات موسمية مثل مهرجان «المعية» لحصاد القمح.",
    facts: [["المساحة", "نحو 80 ألف م²"], ["البيوت الطينية", "قرابة 400 بيت"], ["دكاكين المجلس", "52 دكاناً"], ["الأبواب", "4 أبواب"]],
  },
  {
    name: "متحف العبري التراثي",
    kind: "متحف",
    image: "images/place-museum.jpg",
    alt: "رسم توضيحي لمقتنيات تراثية: دلال نحاسية وفوانيس وسلال خوص وباب نجدي",
    summary: "متحف أهلي في محافظة رياض الخبراء يعرض مقتنيات تراثية تحكي تفاصيل الحياة اليومية القديمة في القصيم، من أدوات القهوة والضيافة إلى أدوات الزراعة والبيت النجدي.",
    facts: [["المساحة", "نحو 2,220 م²"], ["المحتوى", "مقتنيات تراثية"]],
  },
  {
    name: "منتجع قهوة وغزال",
    kind: "منتجع ريفي",
    image: "images/place-resort.jpg",
    alt: "رسم توضيحي لجلسة ريفية تحت سعف النخل مع دلة قهوة وغزلان ترعى",
    summary: "منتجع ريفي هادئ بجلسات مخصّصة للأسر، يقدّم إفطاراً يومياً ويضم ملاعب ترفيهية للأطفال. بداية مناسبة ليوم الزيارة قبل التوجه إلى بقية المعالم.",
    facts: [["الأجواء", "ريفية عائلية"], ["يقدّم", "إفطاراً يومياً"], ["للأطفال", "ملاعب ترفيهية"]],
  },
  {
    name: "محميتا الناصرية ووارفة",
    kind: "طبيعة",
    image: "images/place-reserves.jpg",
    alt: "رسم توضيحي لسهل رملي تكسوه الأزهار البرية البنفسجية والصفراء",
    summary: "محميتان طبيعيتان تحتضنان أنواعاً من الأزهار والأعشاب البرية، وتُعدّان من أبرز وجهات السياحة الريفية والبيئية في المحافظة، ويزداد جمالهما في موسم الربيع بعد الأمطار.",
    facts: [["الناصرية", "7 ص – 12 منتصف الليل"], ["وارفة", "9 ص – 9 م"], ["أفضل وقت", "موسم الربيع"]],
  },
  {
    name: "مركز الأمير سلطان الحضاري",
    kind: "ثقافة",
    image: "images/place-cultural-center.jpg",
    alt: "رسم توضيحي لمبنى ثقافي بواجهة مستوحاة من العمارة النجدية",
    summary: "ملتقى المحافظة الثقافي والاجتماعي، تُقام فيه الاحتفالات والمناسبات العامة مثل احتفالات العيد. يضم قسماً ثقافياً فيه صالة محاضرات ومكتبة عامة بقسمين للرجال والنساء.",
    facts: [["صالة المحاضرات", "660 مقعداً"], ["المكتبة", "عامة، بقسمين"]],
  },
];

const buttonsBox = document.getElementById("landmark-buttons");

// Show one landmark in the card and highlight its button.
function showLandmark(index) {
  const place = landmarks[index];
  document.getElementById("landmark-image").src = place.image;
  document.getElementById("landmark-image").alt = place.alt;
  document.getElementById("landmark-name").textContent = place.name;
  document.getElementById("landmark-summary").textContent = place.summary;

  const factsBox = document.getElementById("landmark-facts");
  factsBox.innerHTML = "";
  place.facts.forEach(function (fact) {
    const div = document.createElement("div");
    div.innerHTML = "<span>" + fact[0] + "</span><strong>" + fact[1] + "</strong>";
    factsBox.appendChild(div);
  });

  buttonsBox.querySelectorAll("button").forEach(function (button, i) {
    button.classList.toggle("active", i === index);
  });
}

// Create one button for each landmark.
landmarks.forEach(function (place, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.innerHTML = place.name + "<small>" + place.kind + "</small>";
  button.addEventListener("click", function () {
    showLandmark(index);
  });
  buttonsBox.appendChild(button);
});

showLandmark(0);

// ===================== 2. Visit planner =====================

// Road distance to Riyadh Al Khabra in km.
const origins = {
  buraydah: { name: "بريدة", km: 74 },
  unaizah: { name: "عنيزة", km: 46 },
  rass: { name: "الرس", km: 15 },
};

// Places in the suggested visiting order, with suggested minutes at each.
const stops = [
  { name: "منتجع قهوة وغزال", minutes: 75, hint: "إفطار وجلسة ريفية", checked: true },
  { name: "محميتا الناصرية ووارفة", minutes: 120, hint: "نزهة بين الأزهار البرية", checked: true },
  { name: "متحف العبري التراثي", minutes: 45, hint: "جولة بين المقتنيات", checked: false },
  { name: "مركز الأمير سلطان الحضاري", minutes: 30, hint: "وقفة ثقافية", checked: false },
  { name: "بلدة الخبراء التراثية", minutes: 90, hint: "تجوال في الأزقة قبل الغروب", checked: true },
];

const SPEED = 80;       // average speed in km/h
const HOP_MINUTES = 10; // estimated time between two places

// 570 -> "9:30 ص"
function formatClock(minutes) {
  minutes = minutes % 1440;
  const hours24 = Math.floor(minutes / 60);
  const mins = String(minutes % 60).padStart(2, "0");
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return hours12 + ":" + mins + " " + (hours24 < 12 ? "ص" : "م");
}

// 135 -> "ساعتان و15 دقيقة"
function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  let hours = "";
  if (h === 1) hours = "ساعة";
  else if (h === 2) hours = "ساعتان";
  else if (h >= 3 && h <= 10) hours = h + " ساعات";
  else if (h > 10) hours = h + " ساعة";
  const mins = m === 0 ? "" : m + " دقيقة";
  if (hours && mins) return hours + " و" + mins;
  return hours || mins || "0 دقيقة";
}

// Create one checkbox for each place.
const stopsBox = document.getElementById("stops");
stops.forEach(function (stop, index) {
  const label = document.createElement("label");
  label.innerHTML =
    '<input type="checkbox" value="' + index + '"' + (stop.checked ? " checked" : "") + ">" +
    "<span>" + stop.name + "</span><small>" + formatDuration(stop.minutes) + "</small>";
  stopsBox.appendChild(label);
});

// Add one row to the schedule list.
function addRow(list, time, title, detail, isVisit) {
  const li = document.createElement("li");
  if (isVisit) li.className = "visit";
  li.innerHTML =
    '<span class="time">' + formatClock(time) + "</span>" +
    "<span>" + title + (detail ? "<small>" + detail + "</small>" : "") + "</span>";
  list.appendChild(li);
}

// Recalculate the trip every time the user changes something.
function updatePlan() {
  const origin = origins[document.querySelector('input[name="origin"]:checked').value];
  const departAt = Number(document.getElementById("depart").value);
  const chosen = stops.filter(function (stop, index) {
    return stopsBox.querySelector('input[value="' + index + '"]').checked;
  });

  const drive = Math.round((origin.km / SPEED) * 60);
  const list = document.getElementById("schedule");
  list.innerHTML = "";
  let clock = departAt;

  addRow(list, clock, "الانطلاق من " + origin.name, origin.km + " كم إلى رياض الخبراء · " + formatDuration(drive), false);
  clock += drive;

  chosen.forEach(function (stop, index) {
    if (index > 0) {
      addRow(list, clock, "تنقّل داخل المحافظة", formatDuration(HOP_MINUTES), false);
      clock += HOP_MINUTES;
    }
    addRow(list, clock, stop.name, stop.hint + " · " + formatDuration(stop.minutes), true);
    clock += stop.minutes;
  });

  addRow(list, clock, "العودة إلى " + origin.name, origin.km + " كم · " + formatDuration(drive), false);
  clock += drive;
  addRow(list, clock, "الوصول إلى " + origin.name, "", false);

  document.getElementById("result-title").textContent = "رحلتك من " + origin.name;
  document.getElementById("one-way").textContent = origin.km + " كم";
  document.getElementById("round-trip").textContent = origin.km * 2 + " كم";
  document.getElementById("drive-time").textContent = "نحو " + formatDuration(drive);
  document.getElementById("total-time").textContent = formatDuration(clock - departAt);
}

document.getElementById("planner-form").addEventListener("change", updatePlan);
updatePlan();
