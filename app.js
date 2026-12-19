const words = [
  {
    word: "Cozy", translation: "Уютный", level: "A2",
    example: "This room feels cozy.", ru: "В этой комнате уютно.", bg: "#f7e1d8",
    art: `<ellipse cx="145" cy="215" rx="96" ry="15" fill="#c38774" opacity=".3"/>
      <path d="M75 112h119l-9 68q-4 28-48 29t-51-29z" fill="#cb4c43"/>
      <path d="M191 125q43-10 42 21t-45 32" fill="none" stroke="#b53b38" stroke-width="15"/>
      <path d="M79 112h110l-9 61q-4 24-43 25t-45-24z" fill="url(#cup)"/>
      <ellipse cx="134" cy="112" rx="56" ry="15" fill="#f3a899"/>
      <ellipse cx="134" cy="113" rx="46" ry="10" fill="#754332"/>
      <path d="M102 91q-15-16 0-33t0-28M136 89q-15-16 0-33t0-28M167 91q-12-12 0-24" fill="none" stroke="#fff9ed" stroke-width="6" stroke-linecap="round" opacity=".9"/>
      <path d="M101 134l5 35" stroke="#ffc2a8" stroke-width="5" stroke-linecap="round" opacity=".75"/>`
  },
  {
    word: "Breathe", translation: "Дышать", level: "A2",
    example: "Take a moment to breathe.", ru: "Уделите минуту спокойному дыханию.", bg: "#dcefdc",
    art: `<ellipse cx="150" cy="222" rx="86" ry="12" fill="#669771" opacity=".25"/>
      <path d="M146 211q-12-72 13-145" fill="none" stroke="#39794b" stroke-width="8" stroke-linecap="round"/>
      <path d="M151 158Q64 154 64 83q82 0 87 75" fill="url(#leaf)"/>
      <path d="M151 132q-6-85 73-102 5 78-73 102" fill="url(#leaf)"/>
      <path d="M150 187q20-66 89-62-22 60-89 62" fill="url(#leaf)"/>
      <path d="M82 100q42 28 65 54M208 47q-37 47-55 82M223 139q-44 19-69 45" stroke="#d4f4b4" stroke-width="3" fill="none"/>
      <path d="M43 57h24m-12-12v24M244 83h18m-9-9v18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
  },
  {
    word: "Wander", translation: "Бродить", level: "B1",
    example: "We wander through the city.", ru: "Мы бродим по городу.", bg: "#e5e3f5",
    art: `<circle cx="211" cy="54" r="25" fill="#ffce71"/>
      <path d="M18 194l73-105 52 69 44-82 95 118z" fill="url(#mount)"/>
      <path d="M68 123l23-34 25 33-25-10zM166 115l21-39 29 38-29-12z" fill="#f8f6ff"/>
      <path d="M17 190q58-33 127-6t139-10v46H17z" fill="#527e68"/>
      <path d="M153 218q-35-20 1-37t12-27q40 23 5 42t21 22z" fill="#f3c79a"/>
      <path d="M45 181v-28m-11 13 11-27 12 27zM246 180v-23m-11 12 11-24 12 24z" fill="#315d49" stroke="#315d49" stroke-width="3"/>`
  }
];
const $ = id => document.getElementById(id);
let current = 0;
const defs = `<defs>
  <linearGradient id="cup" x2="1" y2="1"><stop stop-color="#ff9a79"/><stop offset="1" stop-color="#d94b40"/></linearGradient>
  <linearGradient id="leaf" x2="1" y2="1"><stop stop-color="#a7db75"/><stop offset="1" stop-color="#32824d"/></linearGradient>
  <linearGradient id="mount" x2="1" y2="1"><stop stop-color="#a3a1db"/><stop offset="1" stop-color="#6769a8"/></linearGradient>
</defs>`;
function renderWord(announce = false) {
  const w = words[current];
  for (const [id, value] of Object.entries({word:w.word, translation:w.translation, level:w.level, example:w.example, "example-ru":w.ru, counter:`0${current+1} / 0${words.length}`})) $(id).textContent = value;
  $("scene").style.background = w.bg;
  $("scene").innerHTML = `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">${defs}${w.art}</svg>`;
  if (announce) $("announcement").textContent = `${w.word} — ${w.translation}`;
}
$("next").addEventListener("click", () => {current = (current+1)%words.length; renderWord(true);});
$("prev").addEventListener("click", () => {current = (current+words.length-1)%words.length; renderWord(true);});
$("speak").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    $("announcement").textContent = "Озвучивание не поддерживается в этом браузере.";
    $("speak").querySelector("span").textContent = "Недоступно";
    return;
  }
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(words[current].word);
  speech.lang = "en-US";
  speech.rate = .85;
  window.speechSynthesis.speak(speech);
});
const toggle = document.querySelector(".menu-toggle");
const nav = $("navigation");
function closeMenu() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if(e.key === "Escape") closeMenu(); });
renderWord();
const intro = $("intro");
intro.addEventListener("animationend", e => { if(e.target === intro) intro.remove(); });
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) intro.remove();
setTimeout(() => intro.remove(), 3000);
