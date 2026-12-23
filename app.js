const CASE_STUDIES = {
  "esports-flagship": {
    kicker: "PLATFORM ESPORTS & OFFICIAL BROADCASTS",
    title: "Douyin VALORANT Cup S3–S4 & Official Live",
    summary:
      "Billion-impression platform tournaments combined with studio-grade official game broadcasts.",
    metrics: [
      "VALORANT Cup S3: 3.7B Live Impressions",
      "VALORANT Cup S4: 2.46B Live Impressions",
      "18 Douyin Hot Searches",
      "HoK Dev Live: 580K+ Reach / 6K+ PCU"
    ],
    detail:
      "We own the full tournament lifecycle — format architecture, creator rosters, multi-camera studio staging, and rapid post-match clip amplification. Alongside VALORANT Cups, we produced Douyin Honor of Kings Cup S2 (1.4B+ impressions), Identity V Fun Cup S3 (899M impressions), and 6-platform simultaneous DNF Mobile update broadcasts."
  },
  "r1999-crossover": {
    kicker: "CELEBRITY CROSSOVER & CREATIVE DESIGN",
    title: "Reverse: 1999 Spring Festival Campaign",
    summary:
      "Cross-cultural theme-song campaign uniting artist Chen Lijun and composer Frankie Chan.",
    metrics: [
      "Douyin · Xiaohongshu · Bilibili · Weibo",
      "Custom Poster & MV Visual Suite",
      "Mainstream → Player Conversion"
    ],
    detail:
      "To break beyond core ACG circles for the Spring Festival release, our studio crafted bespoke posters, video cutdowns, and platform-native assets tailored for four major Chinese social ecosystems — translating cultural buzz directly into game installs."
  },
  "hok-offline": {
    kicker: "OFFLINE EXPERIENTIAL EVENTS",
    title: "Honor of Kings: World Offline Playtests",
    summary:
      "Confidential KOL and core-player playtests executed at 150-guest scale with zero operational errors.",
    metrics: [
      "150-Guest Playtest Arena",
      "Strict NDA & Security Protocols",
      "End-to-End Venue & Online PR"
    ],
    detail:
      "Across 2023 and 2024 editions, Sui Xing Culture handled venue architecture, gaming rig deployment, on-site hospitality, and coordinated social dissemination — preserving IP immersion while generating controlled pre-launch excitement."
  },
  "official-ops": {
    kicker: "OFFICIAL ACCOUNT OPERATIONS",
    title: "Multi-Platform Channel Growth & 0-to-1 Incubation",
    summary:
      "Consistent 2x–5x KPI over-delivery across WeChat Video, Douyin, Kuaishou, Bilibili, and Xiaohongshu.",
    metrics: [
      "Peacekeeper Elite: 170M+ Views (240% KPI)",
      "Naruto Mobile: 70M+ Views (500%+ KPI)",
      "PEL RedNote: 0 → 150K in 4 Months",
      "Tencent Games Bilibili: 15x Baseline Lift"
    ],
    detail:
      "We pair daily trend radars and original serialized formats (including live-action variety, documentaries, and AI vocal remixes) with rigorous monthly analytics — turning official channels into organic acquisition engines."
  },
  "kol-matrix": {
    kicker: "FULL-FUNNEL KOL MARKETING",
    title: "Genshin Impact, ZZZ, HoK & VALORANT Mobile",
    summary:
      "4,000+ gaming creators spanning MOBA, FPS, ACG, Cosplay, Animation, and AIGC.",
    metrics: [
      "4,000+ Total KOL Network",
      "685M+ Combined Follower Reach",
      "12 Mega-KOLs (10M+) · 500+ Core Creators"
    ],
    detail:
      "By combining vertical IP storytellers with mainstream gaming entertainers, we consistently drive launch-week hot searches, lower new-player onboarding friction, and build lasting community momentum for Tier-1 releases."
  },
  "live-commerce": {
    kicker: "LIVE E-COMMERCE & CREATOR CAMPS",
    title: "High-Converting Live Commerce & 7-Day Experiential Camps",
    summary:
      "Seamless bridges from gaming entertainment into measurable GMV and offline fan immersion.",
    metrics: [
      "Chen Shuo Food: RMB 5M Single Session",
      "SEVENCHIC: RMB 3M+ Monthly GMV (#1 Category)",
      "HoK Merch Launch: RMB 1M+ Day-One GMV",
      "Future Producer Camp: 7 Days · 0 Errors"
    ],
    detail:
      "Our live operations division delivers custom set visuals, real-time pacing telemetry, and disciplined SOPs — serving both brand flagship live rooms and multi-day offline creator camps."
  }
};

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });
}

const navDrawer = document.getElementById("nav-drawer");
for (const btn of document.querySelectorAll("[data-open-dialog]")) {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-open-dialog");
    if (navDrawer?.open && targetId !== "nav-drawer") navDrawer.close();
    const target = document.getElementById(targetId);
    if (target && !target.open) target.showModal();
  });
}

for (const link of document.querySelectorAll("[data-close-drawer]")) {
  link.addEventListener("click", () => {
    if (navDrawer?.open) navDrawer.close();
  });
}

const filterTabs = Array.from(document.querySelectorAll('[role="tab"][data-filter]'));
const workCards = Array.from(document.querySelectorAll("#work-grid .bento-card"));

function applyFilter(tab, moveFocus = false) {
  const key = tab.dataset.filter;
  for (const t of filterTabs) {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
  }
  for (const card of workCards) {
    card.hidden = key !== "all" && card.dataset.category !== key;
  }
  if (moveFocus) tab.focus();
}

for (const tab of filterTabs) {
  tab.addEventListener("click", () => applyFilter(tab));
  tab.addEventListener("keydown", (e) => {
    const i = filterTabs.indexOf(tab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      applyFilter(filterTabs[(i + 1) % filterTabs.length], true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      applyFilter(filterTabs[(i - 1 + filterTabs.length) % filterTabs.length], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      applyFilter(filterTabs[0], true);
    } else if (e.key === "End") {
      e.preventDefault();
      applyFilter(filterTabs[filterTabs.length - 1], true);
    }
  });
}

const caseDialog = document.getElementById("case-dialog");
const caseKicker = document.getElementById("case-dialog-kicker");
const caseTitle = document.getElementById("case-dialog-title");
const caseSummary = document.getElementById("case-dialog-summary");
const caseMetrics = document.getElementById("case-dialog-metrics");
const caseDetail = document.getElementById("case-dialog-detail");

for (const btn of document.querySelectorAll("[data-case-id]")) {
  btn.addEventListener("click", () => {
    const data = CASE_STUDIES[btn.dataset.caseId];
    if (!data || !caseDialog) return;
    caseKicker.textContent = data.kicker;
    caseTitle.textContent = data.title;
    caseSummary.textContent = data.summary;
    caseMetrics.replaceChildren(
      ...data.metrics.map((m) => {
        const li = document.createElement("li");
        li.textContent = m;
        return li;
      })
    );
    caseDetail.textContent = data.detail;
    caseDialog.showModal();
  });
}

const artDialog = document.getElementById("art-dialog");
const artTitle = document.getElementById("art-dialog-title");
const artImg = document.getElementById("art-dialog-img");
const artDesc = document.getElementById("art-dialog-desc");

for (const btn of document.querySelectorAll("[data-art-src]")) {
  btn.addEventListener("click", () => {
    if (!artDialog) return;
    artTitle.textContent = btn.dataset.artTitle || "Studio Artwork";
    artImg.src = btn.dataset.artSrc;
    artImg.alt = btn.dataset.artTitle || "Sui Xing Culture artwork";
    artDesc.textContent = btn.dataset.artDesc || "";
    artDialog.showModal();
  });
}

const contactDialog = document.getElementById("contact-dialog");
const inquiryForm = document.getElementById("inquiry-form");
const inquiryStatus = document.getElementById("inquiry-status");
const cancelInquiry = document.getElementById("cancel-inquiry");

cancelInquiry?.addEventListener("click", () => contactDialog?.close());

inquiryForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(inquiryForm);
  const brief = [
    "[Sui Xing Culture — Partnership Inquiry]",
    `Name: ${fd.get("name")}`,
    `Company: ${fd.get("org")}`,
    `Email: ${fd.get("email")}`,
    `Focus: ${fd.get("service")}`,
    `Overview: ${fd.get("message")}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(brief);
    inquiryStatus.textContent =
      "Formatted brief copied to clipboard — ready to share via email or WeChat.";
  } catch {
    inquiryStatus.textContent =
      "Brief prepared. Reach out to Hangzhou Suixing Culture Media Co., Ltd. to continue.";
  }
});
