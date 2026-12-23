const CASE_DETAILS = {
  hoyoverse: {
    kicker: "Cross-Genre KOL Marketing",
    title: "Genshin Impact & Zenless Zone Zero",
    summary:
      "Dual-track creator amplification uniting hardcore ACG storytellers with mainstream gaming streamers.",
    metrics: ["4,000+ KOL Pool", "Cross-Genre Breakout", "Multi-Platform Sync"],
    detail:
      "For Zenless Zone Zero, we broke through traditional anime-game boundaries by pairing vertical lore & showcase creators with cross-genre entertainers. For Genshin Impact, synchronized creator collaborations drove recurring launch-week heat."
  },
  "hok-launch": {
    kicker: "Flagship IP Ecosystem",
    title: "Honor of Kings: World & Honor of Kings: Chess",
    summary:
      "Tiered MOBA streamer matrix tailored for world-building awareness and rapid gameplay adoption.",
    metrics: ["Tiered Streamer Matrix", "3M+ Single Official Video", "High-Energy Live Co-Streams"],
    detail:
      "We structured creator waves around two distinct goals: lore & narrative creators built emotional anticipation for Honor of Kings: World, while high-skill strategy creators delivered plug-and-play guides for Honor of Kings: Chess."
  },
  "fps-launch": {
    kicker: "Full-Campaign Launch",
    title: "VALORANT Mobile & Wildgate",
    summary:
      "End-to-end launch buzz combining co-op squad storytelling, livestreams, and platform hot-search hooks.",
    metrics: ["Trending Chart Placement", "Co-Op Squad Content", "Live + Short Video Loop"],
    detail:
      "From first-test reveals to open beta launches, our resource-driven planning paired custom creator squad challenges with live broadcast spikes to sustain organic player discussion."
  },
  peacekeeper: {
    kicker: "Official Account Operations · WeChat Video",
    title: "Peacekeeper Elite Official Channel",
    summary:
      "High-retention original video series and AI-assisted music remixes that outperformed every KPI.",
    metrics: ["170M+ Views (240% KPI)", "3.4M+ Engagements (180% KPI)", "+217K Followers (210% KPI)"],
    detail:
      "By launching serialized comedy and action columns alongside AI vocal covers, we transformed the official WeChat Video channel into a high-engagement entertainment destination for players."
  },
  naruto: {
    kicker: "Official Account Operations · Douyin & Kuaishou",
    title: "Naruto Mobile Official Channel",
    summary:
      "Dual-platform daily operations powered by rapid trend spotting and turnkey video production.",
    metrics: ["70M+ Total Views", "3M+ Total Likes", "500%+ Overall KPI"],
    detail:
      "Our team ran synchronized editorial calendars, daily trend reports, creative scripts, and monthly analytics reviews across Douyin and Kuaishou — consistently surpassing quarterly KPI targets."
  },
  "rednote-ops": {
    kicker: "0-to-1 Channel Incubation · Xiaohongshu",
    title: "PEL Esports & Lost Light",
    summary:
      "Proven cold-start methodology turning zero-base brand accounts into category benchmarks.",
    metrics: ["PEL: 0 → 150K in 4 Months", "Lost Light: 0 → 60K in 3 Months", "3M+ Organic Views"],
    detail:
      "We established repeatable visual systems, topic testing loops, and community interaction frameworks that earned direct invitations to share our playbooks with publisher teams."
  },
  "valorant-cup": {
    kicker: "Platform-Scale Esports",
    title: "Douyin VALORANT Cup S3 & S4",
    summary:
      "Two consecutive blockbuster creator tournament seasons setting platform-wide engagement benchmarks.",
    metrics: ["S3: 3.7B Live Impressions", "S4: 2.46B Live Impressions", "18 Douyin Hot Searches"],
    detail:
      "Across Seasons 3 and 4, we managed full tournament operations, streamer rosters, broadcast storytelling, and post-match clip matrices — generating 3.3B+ combined tournament video views and 150+ viral 10K-like clips."
  },
  "hok-cup": {
    kicker: "Platform-Scale Esports",
    title: "Douyin Honor of Kings Cup S2",
    summary:
      "Creator-led MOBA tournament built to ignite platform-wide social discussion.",
    metrics: ["1.4B+ Total Impressions", "600+ Campaign Posts", "15M+ Discussions"],
    detail:
      "Combining competitive tournament tension with creator rivalries, our team delivered seamless broadcast execution and multi-wave social amplification."
  },
  "idv-cup": {
    kicker: "Community Esports",
    title: "Identity V Fun Cup S3",
    summary:
      "Entertainment-first creator invitational driving record livestream popularity and meme velocity.",
    metrics: ["899M Total Impressions", "850M Video Views", "27 Viral 10K-Like Clips"],
    detail:
      "Designed around creator chemistry and shareable highlight moments, the tournament produced 37 flagship editorial pieces and sustained peak viewership across every match day."
  },
  "official-live": {
    kicker: "Official Game Broadcasts",
    title: "Honor of Kings & DNF Mobile",
    summary:
      "Studio-grade multi-camera broadcasts synchronized across up to six major streaming platforms.",
    metrics: ["580K+ Single-Stream Reach", "6,000+ Peak Concurrent", "6-Platform Simulcast"],
    detail:
      "From developer gameplay showcases for Honor of Kings to major version update specials for Dungeon & Fighter Mobile, our broadcast crew handles set design, live switching, and real-time audience pacing."
  },
  "ecom-live": {
    kicker: "Live E-Commerce",
    title: "Brand Store & Creator Specials",
    summary:
      "Data-driven live commerce bridging gaming audiences, merchandise drops, and consumer brands.",
    metrics: ["RMB 5M Single-Session", "RMB 3M+ Monthly GMV", "RMB 1M+ Merch Launch Day"],
    detail:
      "We deliver custom visual packaging, host scripting, and real-time conversion optimization — achieving #1 category rankings (SEVENCHIC), RMB 5M creator specials (Chen Shuo Food), and smooth entertainment-to-commerce transitions."
  },
  "offline-events": {
    kicker: "Offline Playtests & Camps",
    title: "Honor of Kings: World & Future Producer Camp",
    summary:
      "Turnkey offline venue builds, confidential playtests, and multi-day experiential camps.",
    metrics: ["150-Guest Playtest Venue", "7-Day Continuous Execution", "0 Operational Errors"],
    detail:
      "Our live-events division manages confidential KOL & core-player playtests, venue fabrication, on-site hospitality, and integrated online PR coverage with zero-error delivery."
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
      if (pressedOutside && isOutside(e, dialog)) {
        dialog.close();
      }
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
    if (navDrawer?.open && targetId !== "nav-drawer") {
      navDrawer.close();
    }
    const target = document.getElementById(targetId);
    if (target && !target.open) {
      target.showModal();
    }
  });
}

for (const link of document.querySelectorAll("[data-close-drawer]")) {
  link.addEventListener("click", () => {
    if (navDrawer?.open) navDrawer.close();
  });
}

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(tab, moveFocus = false) {
  for (const t of tabs) {
    const selected = t === tab;
    t.setAttribute("aria-selected", String(selected));
    t.tabIndex = selected ? 0 : -1;
  }
  for (const p of panels) {
    p.hidden = p.id !== tab.getAttribute("aria-controls");
  }
  if (moveFocus) tab.focus();
}

for (const tab of tabs) {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (e) => {
    const idx = tabs.indexOf(tab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      activateTab(tabs[(idx + 1) % tabs.length], true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      activateTab(tabs[0], true);
    } else if (e.key === "End") {
      e.preventDefault();
      activateTab(tabs[tabs.length - 1], true);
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
    const data = CASE_DETAILS[btn.dataset.caseId];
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

for (const trigger of document.querySelectorAll("[data-art-src]")) {
  trigger.addEventListener("click", () => {
    if (!artDialog) return;
    artTitle.textContent = trigger.dataset.artTitle || "Artwork Preview";
    artImg.src = trigger.dataset.artSrc;
    artImg.alt = trigger.dataset.artTitle || "Sui Xing Culture artwork";
    artDesc.textContent = trigger.dataset.artDesc || "";
    artDialog.showModal();
  });
}

const contactDialog = document.getElementById("contact-dialog");
const inquiryForm = document.getElementById("inquiry-form");
const inquiryStatus = document.getElementById("inquiry-status");
const cancelInquiry = document.getElementById("cancel-inquiry");

cancelInquiry?.addEventListener("click", () => {
  contactDialog?.close();
});

inquiryForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(inquiryForm);
  const summary = [
    `[Sui Xing Culture Partnership Inquiry]`,
    `Name: ${fd.get("name")}`,
    `Company: ${fd.get("org")}`,
    `Email: ${fd.get("email")}`,
    `Service: ${fd.get("service")}`,
    `Brief: ${fd.get("message")}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(summary);
    inquiryStatus.textContent =
      "Inquiry brief copied to your clipboard — ready to paste into email or WeChat.";
  } catch {
    inquiryStatus.textContent =
      "Inquiry prepared. Please send your brief to Hangzhou Suixing Culture Media Co., Ltd.";
  }
});
