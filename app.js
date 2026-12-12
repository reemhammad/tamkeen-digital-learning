"use strict";

const CHANNEL_CONFIG = {
  tenantId: "c7928542-1e64-4821-a662-1e0653fc9009",
  teamId: "694b6c91-4463-45a3-a3ee-6bd45e0a9d35",
  channelId: "19:ea8b710c786042b2a79630a78952f8a9@thread.tacv2",
  channelUrl: "https://teams.cloud.microsoft/l/channel/19%3Aea8b710c786042b2a79630a78952f8a9%40thread.tacv2/3.%20%D8%B1%D9%82%D9%85%D9%86%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%20%D9%88%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%85?groupId=694b6c91-4463-45a3-a3ee-6bd45e0a9d35&tenantId=c7928542-1e64-4821-a662-1e0653fc9009&allowXTenantAccess=False"
};

const categories = [
  { id: "workshops", name: "الورش التدريبية", icon: "🎓", color: "#0796d2", description: "اللقاءات وورش التطوير المهني" },
  { id: "tools", name: "الأدوات الرقمية", icon: "▣", color: "#2aa65a", description: "منصات وتطبيقات تدعم التعلّم" },
  { id: "stars", name: "نجوم تمكين", icon: "★", color: "#f29a1f", description: "الاحتفاء بالممارسات المتميزة" },
  { id: "experiences", name: "تجارب ملهمة", icon: "💡", color: "#e44c55", description: "خبرات صفية وتطبيقات واقعية" },
  { id: "strategies", name: "استراتيجيات التعليم والتعلم", icon: "◈", color: "#8e52bd", description: "طرائق تدريس وتقييم فعّالة" },
  { id: "news", name: "أخبارنا", icon: "◉", color: "#d4aa18", description: "الأخبار والدعوات والمستجدات" }
];

const initialPosts = [
  {
    id: "1796881166345",
    title: "📢 معًا نصنع مستقبل منصة تمكين 💡",
    summary: "دعوة للمشاركة في استبيان «معًا نصنع مستقبل منصة تمكين» للتعرّف إلى الاحتياجات التدريبية والتطلعات والمقترحات لتطوير التعليم والتعلم الرقمي.",
    author: "Reem Oweneh",
    date: "2026-12-10T05:39:26Z",
    category: "news",
    url: buildMessageUrl("1796881166345")
  },
  {
    id: "1796468033637",
    title: "نجوم تمكين",
    summary: "لحظة فخر وتقدير لمبدعي التعليم الرقمي الذين وظّفوا منصة Nearpod داخل حصصهم وحوّلوا التعلّم إلى تجربة تفاعلية ملهمة وممتعة.",
    author: "Nisreen Issa",
    date: "2026-12-05T10:53:53Z",
    category: "stars",
    url: buildMessageUrl("1796468033637")
  },
  {
    id: "1795639808230",
    title: "هل أنتم مستعدون لاكتشاف طرق جديدة تجعل دروس اللغة العربية أكثر تفاعلاً وإبداعاً؟",
    summary: "لقاء تفاعلي ثانٍ بعد الانطلاقة الأولى مع Nearpod، لاستكشاف توظيف المنصة في تعليم اللغة العربية وتحويل الأفكار إلى أنشطة رقمية.",
    author: "Taleed Anati",
    date: "2026-11-23T15:46:07Z",
    category: "workshops",
    url: buildMessageUrl("1795639808230")
  },
  {
    id: "1794577680683",
    title: "والآن حان دور التطبيق!",
    summary: "تجربة تفاعلية ضمن مجتمع تمكين للتعرّف إلى منصة Nearpod واستكشاف أدواتها وتطبيقاتها في تصميم دروس أكثر تفاعلاً ومشاركة.",
    author: "Taleed Anati",
    date: "2026-11-13T13:48:00Z",
    category: "tools",
    url: buildMessageUrl("1794577680683")
  }
];

const state = { posts: initialPosts, selectedCategory: null, query: "", sort: "newest", view: "grid" };
const els = {};
let toastTimer;

document.addEventListener("DOMContentLoaded", () => {
  Object.assign(els, {
    categoryGrid: document.getElementById("categoryGrid"), postsGrid: document.getElementById("postsGrid"),
    searchInput: document.getElementById("searchInput"), sortSelect: document.getElementById("sortSelect"),
    gridViewBtn: document.getElementById("gridViewBtn"), listViewBtn: document.getElementById("listViewBtn"),
    resetBtn: document.getElementById("resetBtn"), activeFilter: document.getElementById("activeFilter"),
    emptyState: document.getElementById("emptyState"), resultsLabel: document.getElementById("resultsLabel"),
    postsCount: document.getElementById("postsCount"), categoriesCount: document.getElementById("categoriesCount"),
    authorsCount: document.getElementById("authorsCount"), lastUpdated: document.getElementById("lastUpdated"),
    channelLink: document.getElementById("channelLink"), syncBtn: document.getElementById("syncBtn"),
    settingsBtn: document.getElementById("settingsBtn"), settingsDialog: document.getElementById("settingsDialog"),
    closeInfoBtn: document.getElementById("closeInfoBtn"), closeInfoPrimary: document.getElementById("closeInfoPrimary"),
    toast: document.getElementById("toast")
  });
  els.channelLink.href = CHANNEL_CONFIG.channelUrl;
  wireEvents();
  render();
});

function wireEvents() {
  els.searchInput.addEventListener("input", e => { state.query = e.target.value.trim(); renderPosts(); });
  els.sortSelect.addEventListener("change", e => { state.sort = e.target.value; renderPosts(); });
  els.gridViewBtn.addEventListener("click", () => setView("grid"));
  els.listViewBtn.addEventListener("click", () => setView("list"));
  els.resetBtn.addEventListener("click", resetFilters);
  els.syncBtn.addEventListener("click", () => showToast("هذه نسخة النشر الأولى. ستُضاف المزامنة التلقائية بعد اعتماد الصلاحيات التقنية."));
  els.settingsBtn.addEventListener("click", () => els.settingsDialog.showModal());
  els.closeInfoBtn.addEventListener("click", () => els.settingsDialog.close());
  els.closeInfoPrimary.addEventListener("click", () => els.settingsDialog.close());
  els.settingsDialog.addEventListener("click", event => { if (event.target === els.settingsDialog) els.settingsDialog.close(); });
}

function render() {
  renderStats(); renderCategories(); renderPosts();
  els.lastUpdated.textContent = `آخر تحديث: ${formatDateTime("2026-12-11T20:36:10Z")}`;
}

function renderStats() {
  const active = new Set(state.posts.map(p => p.category)).size;
  const authors = new Set(state.posts.map(p => p.author).filter(Boolean)).size;
  els.postsCount.textContent = toArabicDigits(state.posts.length);
  els.categoriesCount.textContent = toArabicDigits(active);
  els.authorsCount.textContent = toArabicDigits(authors);
}

function renderCategories() {
  els.categoryGrid.replaceChildren();
  categories.forEach(category => {
    const count = state.posts.filter(p => p.category === category.id).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-card${state.selectedCategory === category.id ? " selected" : ""}`;
    button.style.setProperty("--accent", category.color);
    button.setAttribute("aria-pressed", String(state.selectedCategory === category.id));
    button.innerHTML = `<span class="category-top"><span class="category-icon" aria-hidden="true">${category.icon}</span><span class="category-count">${toArabicDigits(count)}</span></span><h3>${escapeHtml(category.name)}</h3><p>${escapeHtml(category.description)}</p>`;
    button.addEventListener("click", () => {
      state.selectedCategory = state.selectedCategory === category.id ? null : category.id;
      renderCategories(); renderPosts();
      document.getElementById("postsSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    els.categoryGrid.append(button);
  });
}

function renderPosts() {
  const category = getCategory(state.selectedCategory);
  const q = normalize(state.query);
  const filtered = state.posts.filter(post => {
    const inCategory = !state.selectedCategory || post.category === state.selectedCategory;
    const haystack = normalize([post.title, post.summary, post.author, getCategory(post.category)?.name].join(" "));
    return inCategory && (!q || haystack.includes(q));
  }).sort((a, b) => state.sort === "oldest" ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date));

  els.postsGrid.replaceChildren();
  els.postsGrid.classList.toggle("list-view", state.view === "list");
  filtered.forEach(post => els.postsGrid.append(createPostCard(post)));
  els.emptyState.hidden = filtered.length !== 0;
  els.resultsLabel.textContent = `${toArabicDigits(filtered.length)} من ${toArabicDigits(state.posts.length)} منشور`;

  if (category) {
    els.activeFilter.hidden = false;
    els.activeFilter.innerHTML = `<span>التصفية: ${escapeHtml(category.name)}</span><button type="button" aria-label="إزالة التصفية">×</button>`;
    els.activeFilter.querySelector("button").addEventListener("click", () => { state.selectedCategory = null; renderCategories(); renderPosts(); });
  } else {
    els.activeFilter.hidden = true; els.activeFilter.replaceChildren();
  }
}

function createPostCard(post) {
  const category = getCategory(post.category) || categories[5];
  const article = document.createElement("article");
  article.className = "post-card";
  const initials = (post.author || "ت").split(/\s+/).slice(0, 2).map(x => x[0] || "").join("");
  article.innerHTML = `<div class="post-meta"><span class="category-pill" style="--accent:${category.color}">${escapeHtml(category.name)}</span><time class="post-date" datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time></div><h3>${escapeHtml(post.title || "منشور بدون عنوان")}</h3><p>${escapeHtml(post.summary || "افتح المنشور لقراءة التفاصيل كاملة داخل Microsoft Teams.")}</p><div class="post-footer"><span class="author"><span class="avatar" aria-hidden="true">${escapeHtml(initials)}</span>${escapeHtml(post.author || "تمكين")}</span><a class="open-link" href="${escapeHtml(post.url || CHANNEL_CONFIG.channelUrl)}" target="_blank" rel="noopener">فتح المنشور الأصلي ↗</a></div>`;
  return article;
}

function setView(view) {
  state.view = view;
  els.gridViewBtn.classList.toggle("active", view === "grid");
  els.listViewBtn.classList.toggle("active", view === "list");
  els.gridViewBtn.setAttribute("aria-pressed", String(view === "grid"));
  els.listViewBtn.setAttribute("aria-pressed", String(view === "list"));
  renderPosts();
}

function resetFilters() {
  state.selectedCategory = null; state.query = ""; state.sort = "newest";
  els.searchInput.value = ""; els.sortSelect.value = "newest";
  renderCategories(); renderPosts();
}

function buildMessageUrl(messageId) {
  const channel = encodeURIComponent(CHANNEL_CONFIG.channelId);
  const params = new URLSearchParams({ groupId: CHANNEL_CONFIG.teamId, tenantId: CHANNEL_CONFIG.tenantId, parentMessageId: messageId });
  return `https://teams.cloud.microsoft/l/message/${channel}/${messageId}?${params}`;
}
function getCategory(id) { return categories.find(c => c.id === id); }
function normalize(value) { return String(value || "").toLowerCase().normalize("NFD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }
function escapeHtml(value) { return String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])); }
function formatDate(value) { try { return new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value)); } catch (_) { return value; } }
function formatDateTime(value) { try { return new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value)); } catch (_) { return value; } }
function toArabicDigits(value) { return String(value).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]); }
function showToast(message) { clearTimeout(toastTimer); els.toast.textContent = message; els.toast.classList.add("show"); toastTimer = setTimeout(() => els.toast.classList.remove("show"), 5500); }
