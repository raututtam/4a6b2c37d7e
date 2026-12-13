const fallbackSections = [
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
      { title: "1.2 Political and administrative structures of governance — शासनको राजनीतिक तथा प्रशासनिक संरचना", note: "notes/second/1.2-political-administrative-structures.md" }
    ]
  }
];

let sections = [...fallbackSections];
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

const palette = ["#2563eb", "#7c3aed", "#ea580c", "#db2777", "#0d9488", "#16a34a", "#4f46e5", "#d97706"];

function slugId(text, index) {
  const base = String(text || `sec-${index}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `sec-${index}`;
}

function normalizeSyllabus(data) {
  const normalized = [];
  let colorIdx = 0;

  // Main paper object (e.g., id: "second", sections: [...])
  if (data && Array.isArray(data.sections)) {
    const mainTopics = [];
    data.sections.forEach((sec) => {
      if (Array.isArray(sec.topics)) {
        sec.topics.forEach((t) => {
          mainTopics.push({
            title: t.title,
            note: t.note || null,
            examNote: t.examNote || null
          });
        });
      }
    });

    normalized.push({
      id: data.id || "second",
      label: data.label || data.title || "Second Paper",
      tag: data.tag || "Paper II",
      color: palette[colorIdx++ % palette.length],
      topics: mainTopics
    });
  }

  // Additional papers array (Paper III, Paper IV, MoFA Extra I & II)
  if (data && Array.isArray(data.additionalPapers)) {
    data.additionalPapers.forEach((paperObj, pIdx) => {
      const paperTitle = paperObj.paper || `Extra Paper ${pIdx + 1}`;
      const shortLabel = paperTitle.split("(")[0].trim();
      const topics = [];

      if (Array.isArray(paperObj.sections)) {
        paperObj.sections.forEach((sec) => {
          const secPrefix = sec.title ? `${sec.title} — ` : "";
          if (Array.isArray(sec.topics)) {
            sec.topics.forEach((t) => {
              topics.push({
                title: `${secPrefix}${t.title}`,
                note: t.note || null,
                examNote: t.examNote || null
              });
            });
          }
        });
      }

      normalized.push({
        id: slugId(shortLabel, pIdx + 2),
        label: shortLabel,
        tag: paperTitle,
        color: palette[colorIdx++ % palette.length],
        topics
      });
    });
  }

  return normalized.length ? normalized : fallbackSections;
}

async function loadSyllabus() {
  try {
    const res = await fetch("./syllabus.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    sections = normalizeSyllabus(data);
  } catch (err) {
    console.warn("Using fallbackSections because syllabus.json could not be loaded:", err);
    sections = [...fallbackSections];
  }
  renderNav();
  renderCards();
}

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
      sec.tag.toLowerCase().includes(q) ||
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
  modalBody.innerHTML = `
    <div id="topicList"></div>
    <div id="noteModePicker" class="note-mode-picker" style="display: none; margin: 12px 0; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px;"></div>
    <div id="noteViewer" class="note-box" style="display: none; margin-top: 12px; padding: 14px; border: 1px solid #e2e8f0; border-radius: 8px;"></div>
  `;

  const topicList = document.getElementById("topicList");
  const modePicker = document.getElementById("noteModePicker");
  const noteViewer = document.getElementById("noteViewer");

  async function loadMarkdownFile(path) {
    noteViewer.style.display = "block";
    noteViewer.innerHTML = `<p>Loading <code>${escapeHtml(path)}</code>...</p>`;
    try {
      const res = await fetch(path, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const md = await res.text();
      noteViewer.innerHTML = typeof marked !== "undefined"
        ? marked.parse(md)
        : `<pre>${escapeHtml(md)}</pre>`;
    } catch (err) {
      noteViewer.innerHTML = `<p>Could not load <code>${escapeHtml(path)}</code> (${escapeHtml(err.message)}).</p>`;
    }
  }

  sec.topics.forEach((t) => {
    const hasNormal = Boolean(t.note);
    const hasExam = Boolean(t.examNote);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-btn";

    let badge = "";
    if (hasNormal && hasExam) badge = "  [Normal + Exam Ready]";
    else if (hasNormal) badge = "  [Note Ready]";
    else if (hasExam) badge = "  [Exam Ready]";
    btn.textContent = `${t.title}${badge}`;

    btn.onclick = (e) => {
      e.stopPropagation();
      noteViewer.style.display = "none";
      noteViewer.innerHTML = "";

      if (!hasNormal && !hasExam) {
        modePicker.style.display = "none";
        noteViewer.style.display = "block";
        noteViewer.innerHTML = `<p>No note linked yet for this topic.</p>`;
        return;
      }

      if (hasNormal && !hasExam) {
        modePicker.style.display = "none";
        loadMarkdownFile(t.note);
        return;
      }

      if (!hasNormal && hasExam) {
        modePicker.style.display = "none";
        loadMarkdownFile(t.examNote);
        return;
      }

      modePicker.style.display = "block";
      modePicker.innerHTML = `
        <p style="margin: 0 0 8px;">Choose note type for <strong>${escapeHtml(t.title)}</strong>:</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button type="button" id="btnNormalNote" class="mode-btn">Normal Note</button>
          <button type="button" id="btnExamNote" class="mode-btn">Exam Oriented Answer</button>
        </div>
      `;

      document.getElementById("btnNormalNote").onclick = (ev) => {
        ev.stopPropagation();
        modePicker.style.display = "none";
        loadMarkdownFile(t.note);
      };

      document.getElementById("btnExamNote").onclick = (ev) => {
        ev.stopPropagation();
        modePicker.style.display = "none";
        loadMarkdownFile(t.examNote);
      };
    };

    topicList.appendChild(btn);
  });

  modalBackdrop.hidden = false;
  modalBackdrop.style.display = "flex";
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

loadSyllabus();