/* ============================================================
   COMMUNITY PROBLEM SOLVER — script.js
   ============================================================ */

// ——————————————————————— SEED DATA ———————————————————————
const SEED_PROBLEMS = [
  {
    id: 1,
    title: "My 8-year-old has had a fever for 3 days — what should I do?",
    desc: "My daughter has been having a persistent fever of around 101°F for three days. She's also complaining of a sore throat. We've been giving her paracetamol but it doesn't seem to be fully working. Should I be worried?",
    category: "Medical",
    location: "Delhi",
    time: "2 hours ago",
    answers: [
      { author: "Dr. Ramesh P.", text: "A fever lasting more than 3 days in a child warrants a doctor visit. It could be a bacterial throat infection (strep) that needs antibiotics. Please get a throat swab test done ASAP.", likes: 24, time: "1 hr ago" },
      { author: "Sunita M.", text: "My son had the same thing last month. Turned out to be tonsillitis. Doctor prescribed antibiotics and he was better in 2 days. Don't wait — visit a pediatrician today.", likes: 11, time: "45 min ago" }
    ],
    likes: 18, liked: false
  },
  {
    id: 2,
    title: "How do I stop procrastinating before my board exams?",
    desc: "My Class 12 board exams are in 6 weeks and I just can't seem to focus. I start studying, then end up on Instagram for hours. Every day I feel guilty but the next day is the same. Please help!",
    category: "Study",
    location: "Pune",
    time: "5 hours ago",
    answers: [
      { author: "Arjun S.", text: "Try the Pomodoro technique: study for 25 minutes, then take a 5-minute break. It makes studying feel less overwhelming. Also, delete Instagram from your phone during exams!", likes: 31, time: "4 hrs ago" },
      { author: "Prof. Kavita R.", text: "First — don't be too hard on yourself. Make a realistic timetable, prioritise weak subjects, and study in a quiet space without your phone nearby. Consistency beats cramming.", likes: 19, time: "3 hrs ago" }
    ],
    likes: 42, liked: false
  },
  {
    id: 3,
    title: "There's a massive pothole on MG Road that hasn't been fixed in months",
    desc: "The pothole near MG Road bus stop is huge — two motorcycles have already had accidents there this month. I've complained on the BMC portal but no response. What's the right way to escalate this?",
    category: "Area",
    location: "Bengaluru",
    time: "1 day ago",
    answers: [
      { author: "Civic Helper", text: "Try reporting on the 'FixMyStreet India' platform or tweet at @BBMP_OFFICIAL tagging your local corporator. Public pressure on social media often works faster. You can also file an RTI.", likes: 27, time: "20 hrs ago" }
    ],
    likes: 56, liked: false
  },
  {
    id: 4,
    title: "My laptop won't connect to WiFi after Windows 11 update",
    desc: "After the latest Windows 11 update my laptop stopped detecting any WiFi networks. The adapter shows in Device Manager but no networks appear. I've tried restarting the router. Other devices connect fine.",
    category: "IT",
    location: "",
    time: "3 hours ago",
    answers: [
      { author: "TechGuru99", text: "Open Device Manager → Network Adapters → right-click your WiFi adapter → Uninstall device, then restart. Windows will reinstall the driver automatically. This fixed the same issue for me after the 23H2 update.", likes: 38, time: "2 hrs ago" },
      { author: "Rahul K.", text: "Also try: Settings → System → Troubleshoot → Other troubleshooters → Internet Connections. Sometimes the built-in troubleshooter patches the issue. If not, rolling back the update from Windows Update history often works.", likes: 14, time: "1 hr ago" }
    ],
    likes: 29, liked: false
  },
  {
    id: 5,
    title: "Feeling left out in my college friend group — how do I handle this?",
    desc: "My college friends have a separate chat group I'm not in, and they often make plans without me. When I'm around them it feels fine, but I always find out about their hangouts after. It's really affecting my confidence. What should I do?",
    category: "Social",
    location: "Hyderabad",
    time: "6 hours ago",
    answers: [
      { author: "Meena T.", text: "I went through this in my first year. Talk to one close friend from the group privately — not to complain, but to say you'd love to hang out more. Sometimes people assume you're busy. Direct communication works wonders.", likes: 22, time: "5 hrs ago" }
    ],
    likes: 34, liked: false
  },
  {
    id: 6,
    title: "Best offline RPG games for Android under 1GB?",
    desc: "Looking for engaging RPG games I can play without internet on my mid-range Android phone. Prefer ones with a good story and at least 10+ hours of gameplay. Budget: free or under ₹200.",
    category: "Entertainment",
    location: "",
    time: "8 hours ago",
    answers: [
      { author: "GameMaster77", text: "Try 'Pascal's Wager', 'Grimvalor', or 'Alto's Odyssey'. For completely free, 'Soul Knight' and 'Dungeon Quest' are excellent. All under 500MB and have great offline gameplay!", likes: 45, time: "7 hrs ago" },
      { author: "Priya G.", text: "Stardew Valley is only ₹199 and has 40+ hours of content easily! It's a farming RPG — addictively good. Also 'Vampire Survivors' is free and brilliant.", likes: 33, time: "6 hrs ago" }
    ],
    likes: 61, liked: false
  }
];

// ——————————————————————— STATE ———————————————————————
let problems = [];
let currentFilter = "All";
let currentProblemId = null;
let darkMode = false;

const CAT_ICONS = {
  Medical: "fa-heart-pulse",
  Study: "fa-graduation-cap",
  Social: "fa-users",
  Area: "fa-map-pin",
  Entertainment: "fa-film",
  IT: "fa-laptop-code"
};

// ——————————————————————— INIT ———————————————————————
function init() {
  // Load from localStorage or use seed
  const stored = localStorage.getItem("cps_problems");
  problems = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(SEED_PROBLEMS));
  if (!stored) save();

  // Dark mode
  const storedDark = localStorage.getItem("cps_dark");
  if (storedDark === "true") { darkMode = true; applyDark(); }

  renderProblems();
  updateStats();
  setupCharCounters();
}

function save() {
  localStorage.setItem("cps_problems", JSON.stringify(problems));
}

// ——————————————————————— PAGE NAV ———————————————————————
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");

  // Update nav active state
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  if (page === "home") document.getElementById("nav-home").classList.add("active");
  if (page === "post") document.getElementById("nav-post").classList.add("active");

  // Reset form
  if (page === "post") {
    document.getElementById("post-form").style.display = "";
    document.getElementById("form-success").style.display = "none";
    document.getElementById("post-form").reset();
    document.getElementById("medical-disclaimer").classList.remove("show");
    document.getElementById("title-count").textContent = "0/120";
    document.getElementById("desc-count").textContent = "0/1000";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToProblems() {
  document.getElementById("problems-section").scrollIntoView({ behavior: "smooth" });
}

// ——————————————————————— RENDER PROBLEMS ———————————————————————
function renderProblems(list) {
  const grid = document.getElementById("problems-grid");
  const empty = document.getElementById("empty-state");
  const info = document.getElementById("results-info");
  const toRender = list !== undefined ? list : getFiltered();

  grid.innerHTML = "";

  if (toRender.length === 0) {
    grid.style.display = "none";
    empty.style.display = "flex";
    info.textContent = "";
    return;
  }

  grid.style.display = "grid";
  empty.style.display = "none";

  info.textContent = toRender.length === problems.length
    ? `Showing all ${toRender.length} problems`
    : `Showing ${toRender.length} of ${problems.length} problems`;

  toRender.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = `problem-card cat-${p.category}`;
    card.style.animationDelay = `${i * 0.06}s`;

    const icon = CAT_ICONS[p.category] || "fa-circle-question";
    const ansCount = p.answers ? p.answers.length : 0;
    const locHtml = p.location
      ? `<div class="card-location"><i class="fa fa-map-pin"></i> ${p.location}</div>` : "";

    card.innerHTML = `
      <div class="card-top">
        <div class="cat-badge"><i class="fa ${icon}"></i> ${p.category}</div>
        <span class="card-time">${p.time}</span>
      </div>
      <div class="card-title">${escHtml(p.title)}</div>
      <div class="card-desc">${escHtml(p.desc)}</div>
      ${locHtml}
      <div class="card-footer">
        <button class="btn-view" onclick="openDetail(${p.id}); event.stopPropagation();">
          <i class="fa fa-comments"></i> View Answers
        </button>
        <div class="card-meta">
          <span class="answers-count"><i class="fa fa-comment"></i> ${ansCount}</span>
          <button class="like-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike(${p.id}, event)">
            <i class="fa${p.liked ? '-solid' : '-regular'} fa-heart"></i> ${p.likes}
          </button>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openDetail(p.id));
    grid.appendChild(card);
  });
}

function getFiltered() {
  const query = document.getElementById("search-input").value.toLowerCase().trim();
  return problems.filter(p => {
    const catMatch = currentFilter === "All" || p.category === currentFilter;
    const searchMatch = !query
      || p.title.toLowerCase().includes(query)
      || p.desc.toLowerCase().includes(query)
      || p.category.toLowerCase().includes(query)
      || (p.location && p.location.toLowerCase().includes(query));
    return catMatch && searchMatch;
  });
}

// ——————————————————————— FILTER & SEARCH ———————————————————————
function setFilter(cat, el) {
  currentFilter = cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  renderProblems();
}

function filterProblems() {
  renderProblems();
}

// ——————————————————————— LIKE ———————————————————————
function toggleLike(id, e) {
  e.stopPropagation();
  const p = problems.find(x => x.id === id);
  if (!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  save();
  renderProblems();
}

// ——————————————————————— DETAIL PAGE ———————————————————————
function openDetail(id) {
  currentProblemId = id;
  const p = problems.find(x => x.id === id);
  if (!p) return;

  const icon = CAT_ICONS[p.category] || "fa-circle-question";
  const ansCount = p.answers ? p.answers.length : 0;
  const locHtml = p.location
    ? `<div class="detail-meta-item"><i class="fa fa-map-pin"></i> ${p.location}</div>` : "";

  const disclaimerHtml = p.category === "Medical" ? `
    <div class="detail-disclaimer">
      <i class="fa fa-triangle-exclamation"></i>
      <p><strong>Disclaimer:</strong> This is not professional medical advice. Please consult a qualified doctor for any medical concerns.</p>
    </div>` : "";

  const answersHtml = (p.answers || []).map(a => {
    const initials = a.author.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    return `
      <div class="answer-card">
        <div class="answer-avatar">${initials}</div>
        <div style="flex:1">
          <div>
            <span class="answer-author">${escHtml(a.author)}</span>
            <span class="answer-time">${a.time}</span>
          </div>
          <div class="answer-text">${escHtml(a.text)}</div>
          <div class="answer-likes">
            <button class="answer-like-btn"><i class="fa-regular fa-thumbs-up"></i> ${a.likes} helpful</button>
          </div>
        </div>
      </div>`;
  }).join("");

  const noAnswers = ansCount === 0
    ? `<div style="text-align:center;padding:32px 0;color:var(--text3)"><i class="fa fa-comments" style="font-size:2rem"></i><p style="margin-top:12px">No answers yet. Be the first to help!</p></div>` : "";

  document.getElementById("detail-content").innerHTML = `
    <div class="detail-problem cat-${p.category}">
      <div class="cat-badge" style="display:inline-flex"><i class="fa ${icon}"></i> ${p.category}</div>
      <h2 class="detail-title">${escHtml(p.title)}</h2>
      <div class="detail-meta">
        ${locHtml}
        <div class="detail-meta-item"><i class="fa fa-clock"></i> ${p.time}</div>
        <div class="detail-meta-item"><i class="fa fa-comment"></i> ${ansCount} answer${ansCount !== 1 ? "s" : ""}</div>
        <div class="detail-meta-item"><i class="fa-regular fa-heart"></i> ${p.likes} likes</div>
      </div>
      <div class="detail-desc">${escHtml(p.desc)}</div>
      ${disclaimerHtml}
    </div>

    <div class="answers-section">
      <h3>Answers <span>${ansCount}</span></h3>
      ${answersHtml}
      ${noAnswers}
    </div>

    <div class="add-answer-box">
      <h4><i class="fa fa-pen"></i> Share Your Answer</h4>
      <textarea class="answer-textarea" id="answer-input" placeholder="Write a helpful answer…" maxlength="800"></textarea>
      <div class="answer-submit-row">
        <button class="btn-primary" onclick="submitAnswer()"><i class="fa fa-paper-plane"></i> Post Answer</button>
      </div>
    </div>
  `;

  showPage("detail");
}

function submitAnswer() {
  const input = document.getElementById("answer-input");
  const text = input.value.trim();
  if (!text) { input.style.borderColor = "var(--medical)"; setTimeout(() => input.style.borderColor = "", 800); return; }

  const p = problems.find(x => x.id === currentProblemId);
  if (!p) return;
  if (!p.answers) p.answers = [];

  p.answers.push({
    author: "You",
    text,
    time: "Just now",
    likes: 0
  });

  save();
  openDetail(currentProblemId);
}

// ——————————————————————— POST PROBLEM ———————————————————————
function submitProblem(e) {
  e.preventDefault();
  const title    = document.getElementById("form-title").value.trim();
  const desc     = document.getElementById("form-desc").value.trim();
  const category = document.getElementById("form-cat").value;
  const location = document.getElementById("form-location").value.trim();

  if (!title || !desc || !category) return;

  const newId = problems.length > 0 ? Math.max(...problems.map(p => p.id)) + 1 : 1;
  problems.unshift({
    id: newId,
    title, desc, category, location,
    time: "Just now",
    answers: [],
    likes: 0,
    liked: false
  });

  save();
  updateStats();
  renderProblems();

  document.getElementById("post-form").style.display = "none";
  document.getElementById("form-success").style.display = "flex";
}

function checkMedical() {
  const cat = document.getElementById("form-cat").value;
  const disc = document.getElementById("medical-disclaimer");
  if (cat === "Medical") disc.classList.add("show");
  else disc.classList.remove("show");
}

// ——————————————————————— DARK MODE ———————————————————————
function toggleDark() {
  darkMode = !darkMode;
  applyDark();
  localStorage.setItem("cps_dark", darkMode);
}

function applyDark() {
  document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  document.getElementById("dark-icon").className = darkMode ? "fa fa-sun" : "fa fa-moon";
}

// ——————————————————————— MOBILE MENU ———————————————————————
function toggleMenu() {
  document.getElementById("mobile-menu").classList.toggle("open");
}
function closeMenu() {
  document.getElementById("mobile-menu").classList.remove("open");
}

// ——————————————————————— CHAR COUNTERS ———————————————————————
function setupCharCounters() {
  const titleInput = document.getElementById("form-title");
  const descInput  = document.getElementById("form-desc");
  titleInput.addEventListener("input", () => {
    document.getElementById("title-count").textContent = `${titleInput.value.length}/120`;
  });
  descInput.addEventListener("input", () => {
    document.getElementById("desc-count").textContent = `${descInput.value.length}/1000`;
  });
}

// ——————————————————————— STATS ———————————————————————
function updateStats() {
  const totalAnswers = problems.reduce((s, p) => s + (p.answers ? p.answers.length : 0), 0);
  animateCounter("stat-problems", problems.length);
  animateCounter("stat-answers", totalAnswers);
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  const start = parseInt(el.textContent) || 0;
  const duration = 700;
  const step = (timestamp, startTs) => {
    const progress = Math.min((timestamp - startTs) / duration, 1);
    el.textContent = Math.floor(start + (target - start) * easeOut(progress));
    if (progress < 1) requestAnimationFrame(ts => step(ts, startTs));
  };
  requestAnimationFrame(ts => step(ts, ts));
}

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

// ——————————————————————— UTILS ———————————————————————
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ——————————————————————— START ———————————————————————
init();
