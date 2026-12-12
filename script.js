const sections = [
  {
    id: "first",
    label: "First",
    tag: "Paper · First",
    color: "#2563eb",
    topics: [
      { title: "Add First syllabus item 1", note: null }
    ]
  },
  {
    id: "second",
    label: "Second (शासन प्रणाली)",
    tag: "Paper · Second",
    color: "#7c3aed",
    topics: [
      { title: "1.1 Fundamentals of governance — शासनका आधारभूत पक्षहरू", note: "notes/second/1.1-fundamentals-of-governance.md" },
      { title: "1.2 Political and administrative structures of governance — शासनको राजनीतिक तथा प्रशासनिक संरचना", note: null },
      { title: "1.3 Right to information and transparency — सूचनाको हक र पारदर्शिता", note: null },
      { title: "1.4 Nation building and state building — राष्ट्र निर्माण र राज्य निर्माण", note: null },
      { title: "1.5 Governance systems in Nepal — नेपालको शासन प्रणाली", note: null },
      { title: "1.6 National security management — राष्ट्रिय सुरक्षा व्यवस्थापन", note: null },
      { title: "1.7 Multi-level governance and Nepal — बहुस्तरीय शासन र नेपाल", note: null },
      { title: "2.1 Constitutionalism — संविधानवाद", note: null },
      { title: "2.2 Constitutional development in Nepal — नेपालको संवैधानिक विकासक्रम", note: null },
      { title: "2.3.1 Present constitution: Salient features, executive, legislative & judiciary", note: null },
      { title: "2.3.2 Present constitution: Fundamental rights, DPSP & policies", note: null },
      { title: "2.3.3 Constitutional and statutory bodies — संवैधानिक र कानूनी निकाय", note: null },
      { title: "2.4 Human rights — मानव अधिकार", note: null },
      { title: "2.5 Civic sense, duties and responsibilities — नागरिक चेतना, कर्तव्य र जिम्मेवारी", note: null },
      { title: "2.6 Sources of law and law making process in Nepal — कानूनका स्रोत र निर्माण प्रक्रिया", note: null },
      { title: "2.7 Rule of law, inclusion and affirmative action — कानूनी राज्य, समावेशीकरण र सकारात्मक विभेद", note: null },
      { title: "3.1 Concept, functions, characteristics and role of public service", note: null },
      { title: "3.2 Public service delivery — सार्वजनिक सेवा प्रवाह", note: null },
      { title: "3.3 Political neutrality, commitment, transparency and accountability", note: null },
      { title: "3.4 Utilization of public funds, ethics and morality — सार्वजनिक कोष, सदाचार र नैतिकता", note: null },
      { title: "3.5 Public management, civil service and bureaucracy", note: null },
      { title: "3.6 Public policy: formulation process and analysis — सार्वजनिक नीति तर्जुमा र विश्लेषण", note: null },
      { title: "3.7 Public Service Charter — सार्वजनिक सेवा बडापत्र", note: null },
      { title: "3.8 E-governance — विद्युतीय शासन", note: null },
      { title: "4.1 Human Resource Management — मानव स्रोत व्यवस्थापन", note: null },
      { title: "4.2 Public financial management: planning and budgeting in Nepal", note: null },
      { title: "4.3 Government accounting and auditing system in Nepal", note: null },
      { title: "4.4 Financial management and social accountability", note: null },
      { title: "4.5 Development planning and current periodic plan — विकास योजना र आवधिक योजना", note: null },
      { title: "4.6 Participatory planning and development — सहभागितामूलक योजना र विकास", note: null }
    ]
  },
  {
    id: "third",
    label: "Third",
    tag: "Paper · Third",
    color: "#ea580c",
    topics: [
      { title: "Add Third syllabus item 1", note: null }
    ]
  },
  {
    id: "fourth",
    label: "Fourth",
    tag: "Paper · Fourth",
    color: "#db2777",
    topics: [
      { title: "Add Fourth syllabus item 1", note: null }
    ]
  },
  {
    id: "mofa-fifth",
    label: "MoFA(Fifth)",
    tag: "MoFA · Fifth",
    color: "#0d9488",
    topics: [
      { title: "Add MoFA(Fifth) syllabus item 1", note: null }
    ]
  },
  {
    id: "mofa-sixth",
    label: "MoFA(Sixth)",
    tag: "MoFA · Sixth",
    color: "#16a34a",
    topics: [
      { title: "Add MoFA(Sixth) syllabus item 1", note: null }
    ]
  }
];

let activeSection = "all";
let query = "";

const sectionNav = document.getElementById("sectionNav");
const filterPills = document.getElementById("filterPills");
const cardsGrid = document.getElementById("cardsGrid");
const pageTitle = document.getElementById("pageTitle");
const searchInput = document.getElementById("searchInput");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function selectSection(id) {
  activeSection = id;
  renderNav();
  renderCards();
}

function renderNav() {
  sectionNav.innerHTML = "";
  filterPills.innerHTML = "";

  const entries = [{ id: "all", label: "All Sections" }, ...sections];
  entries.forEach((entry) => {
    const navBtn = document.createElement("button");
    navBtn.type = "button";
    navBtn.className = `nav-btn ${activeSection === entry.id ? "active" : ""}`;
    navBtn.textContent = entry.label;
    navBtn.onclick = () => selectSection(entry.id);
    sectionNav.appendChild(navBtn);

    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `pill ${activeSection === entry.id ? "active" : ""}`;
    pill.textContent = entry.id === "all" ? "All" : entry.label;
    pill.onclick = () => selectSection(entry.id);
    filterPills.appendChild(pill);
  });
}

function getFiltered() {
  const q = query.trim().toLowerCase();
  return sections.filter((sec) => {
    const okSection = activeSection === "all" || sec.id === activeSection;
    const okSearch =
      !q ||
      sec.label.toLowerCase().includes(q) ||
      sec.topics.some((t) => t.title.toLowerCase().includes(q));
    return okSection && okSearch;
  });
}

function renderCards() {
  const list = getFiltered();
  cardsGrid.innerHTML = "";
  const current = sections.find((s) => s.id === activeSection);
  pageTitle.textContent = current ? current.label : "All Sections";

  if (!list.length) {
    cardsGrid.innerHTML = `<p>No matching topics found.</p>`;
    return;
  }

  list.forEach((sec) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--card-color", sec.color);

    const preview = sec.topics
      .slice(0, 3)
      .map((t) => `<li>${escapeHtml(t.title)}</li>`)
      .join("");

    card.innerHTML = `
      <div>
        <span class="tag">${escapeHtml(sec.tag)}</span>
        <h3>${escapeHtml(sec.label)}</h3>
        <ul>${preview}</ul>
      </div>
      <div class="card-foot">${sec.topics.length} topics · Click to open</div>
    `;

    card.onclick = () => openSectionModal(sec);
    cardsGrid.appendChild(card);
  });
}

function openSectionModal(sec) {
  modalTag.textContent = sec.tag;
  modalTitle.textContent = sec.label;
  modalBody.innerHTML = `<div id="topicList"></div><div id="noteViewer" class="note-box" hidden></div>`;

  const topicList = document.getElementById("topicList");
  const noteViewer = document.getElementById("noteViewer");

  sec.topics.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-btn";
    btn.textContent = t.note ? `${t.title}  [Note Ready]` : t.title;
    btn.onclick = async () => {
      noteViewer.hidden = false;
      if (!t.note) {
        noteViewer.innerHTML = `<p>No Obsidian note linked yet for this topic.</p>`;
        return;
      }
      noteViewer.innerHTML = `<p>Loading note...</p>`;
      try {
        const res = await fetch(t.note);
        if (!res.ok) throw new Error("Not found");
        const md = await res.text();
        noteViewer.innerHTML = marked.parse(md);
      } catch {
        noteViewer.innerHTML = `<p>Could not load <code>${escapeHtml(t.note)}</code>. Run via a local server or push to GitLab Pages.</p>`;
      }
    };
    topicList.appendChild(btn);
  });

  modalBackdrop.hidden = false;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

searchInput.addEventListener("input", (e) => {
  query = e.target.value;
  renderCards();
});

closeModal.addEventListener("click", () => (modalBackdrop.hidden = true));
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.hidden = true;
});

renderNav();
renderCards();