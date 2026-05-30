// ============================================================
//  EDITABLE MOVIE DATA — Add, remove, or edit entries freely
// ============================================================

const SITE_CONFIG = {
  siteName: "Pahe.in",
  tagline: "HQ Movies at Affordable Size",
  logoText: "Pahe",
  logoSpan: ".in",
  footerText: "© 2024 Pahe.in Clone — For educational purposes only.",
  navLinks: [
    { label: "Home", href: "index.html" },
    { label: "Movies", href: "#movies" },
    { label: "TV Shows", href: "#tvshows" },
    { label: "How to Download", href: "how-to-download.html" },
    { label: "Contact", href: "#contact" },
  ],
  categories: [
    "All", "Action", "Adventure", "Animation", "Comedy", "Crime",
    "Drama", "Horror", "Romance", "Sci-Fi", "Thriller", "TV Pack"
  ]
};

// ============================================================
//  MOVIES ARRAY — Edit title, year, quality, genre, image,
//  description, and download links here.
// ============================================================
const MOVIES = [
  {
    id: 1,
    title: "Project Hail Mary",
    year: 2026,
    quality: ["480p", "720p", "1080p"],
    type: "WEB-DL",
    genre: ["Adventure", "Comedy", "Drama", "Sci-Fi"],
    isNew: true,
    date: "May 10, 2026",
    comments: 85,
    description: "A science teacher wakes up alone on a spaceship. As his memory returns, he discovers a desperate mission and an unexpected friendship that may be humanity's last hope.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=Project+Hail+Mary",
    downloads: [
      { label: "480p WEB-DL", size: "350 MB", url: "#" },
      { label: "720p WEB-DL", size: "900 MB", url: "#" },
      { label: "1080p WEB-DL", size: "2.1 GB", url: "#" },
    ]
  },
  {
    id: 2,
    title: "Wuthering Heights",
    year: 2026,
    quality: ["480p", "720p", "1080p", "2160p"],
    type: "BluRay",
    genre: ["Drama", "Romance"],
    isNew: false,
    date: "May 10, 2026",
    comments: 18,
    description: "Tragedy strikes when Heathcliff falls in love with Catherine Earnshaw, a woman from a wealthy family in 18th-century England.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=Wuthering+Heights",
    downloads: [
      { label: "480p BluRay", size: "400 MB", url: "#" },
      { label: "720p BluRay", size: "950 MB", url: "#" },
      { label: "1080p BluRay", size: "2.5 GB", url: "#" },
      { label: "2160p BluRay", size: "8 GB", url: "#" },
    ]
  },
  {
    id: 3,
    title: "The Punisher: One Last Kill",
    year: 2026,
    quality: ["480p", "720p", "1080p"],
    type: "WEB-DL",
    genre: ["Action", "Adventure", "Crime", "Thriller"],
    isNew: true,
    date: "May 13, 2026",
    comments: 13,
    description: "As Frank Castle searches for meaning beyond revenge, an unexpected force pulls him back into a deadly fight with no clean way out.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=The+Punisher",
    downloads: [
      { label: "480p WEB-DL", size: "320 MB", url: "#" },
      { label: "720p WEB-DL", size: "800 MB", url: "#" },
      { label: "1080p WEB-DL", size: "2.0 GB", url: "#" },
    ]
  },
  {
    id: 4,
    title: "Faces of Death",
    year: 2026,
    quality: ["480p", "720p", "1080p"],
    type: "WEB-DL",
    genre: ["Horror"],
    isNew: true,
    date: "May 12, 2026",
    comments: 11,
    description: "A woman employed as a website content moderator stumbles across a series of violent videos recreating infamous death scenes from a notorious film.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=Faces+of+Death",
    downloads: [
      { label: "480p WEB-DL", size: "300 MB", url: "#" },
      { label: "720p WEB-DL", size: "750 MB", url: "#" },
      { label: "1080p WEB-DL", size: "1.8 GB", url: "#" },
    ]
  },
  {
    id: 5,
    title: "The Christophers",
    year: 2026,
    quality: ["480p", "720p", "1080p"],
    type: "WEB-DL",
    genre: ["Comedy", "Drama"],
    isNew: true,
    date: "May 12, 2026",
    comments: 8,
    description: "Desperate for an inheritance, two siblings conspire to forge their late father's unfinished paintings in hopes of cashing in after his death.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=The+Christophers",
    downloads: [
      { label: "480p WEB-DL", size: "280 MB", url: "#" },
      { label: "720p WEB-DL", size: "700 MB", url: "#" },
      { label: "1080p WEB-DL", size: "1.7 GB", url: "#" },
    ]
  },
  {
    id: 6,
    title: "The Guest",
    year: 2014,
    quality: ["480p", "720p", "1080p"],
    type: "BluRay",
    genre: ["Action", "Mystery", "Thriller"],
    isNew: false,
    date: "May 10, 2026",
    comments: 3,
    description: "A soldier introduces himself to a grieving family, claiming to be a friend of their fallen son. But a string of deaths soon casts doubt on his true identity.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=The+Guest",
    downloads: [
      { label: "480p BluRay", size: "350 MB", url: "#" },
      { label: "720p BluRay", size: "850 MB", url: "#" },
      { label: "1080p BluRay", size: "2.2 GB", url: "#" },
    ]
  },
  {
    id: 7,
    title: "Rooster",
    year: 2026,
    quality: ["480p", "720p", "1080p"],
    type: "WEB-DL",
    genre: ["TV Pack"],
    isNew: true,
    date: "May 11, 2026",
    comments: 26,
    description: "Set on a college campus, this comedy series centers on an author's complicated and often chaotic relationship with his strong-willed daughter.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=Rooster+S01",
    downloads: [
      { label: "480p WEB-DL", size: "1.2 GB", url: "#" },
      { label: "720p WEB-DL", size: "3.5 GB", url: "#" },
      { label: "1080p WEB-DL", size: "8 GB", url: "#" },
    ]
  },
  {
    id: 8,
    title: "Dune: Part Three",
    year: 2026,
    quality: ["480p", "720p", "1080p", "2160p"],
    type: "WEB-DL",
    genre: ["Action", "Adventure", "Sci-Fi"],
    isNew: true,
    date: "May 9, 2026",
    comments: 142,
    description: "Paul Atreides continues his destiny-laden journey across the desert planet Arrakis as new factions rise to challenge his rule and the fate of the known universe.",
    poster: "https://via.placeholder.com/220x320/1a1a2e/e94560?text=Dune+Part+3",
    downloads: [
      { label: "480p WEB-DL", size: "450 MB", url: "#" },
      { label: "720p WEB-DL", size: "1.1 GB", url: "#" },
      { label: "1080p WEB-DL", size: "3.2 GB", url: "#" },
      { label: "2160p WEB-DL", size: "9 GB", url: "#" },
    ]
  },
];

// ============================================================
//  RENDER ENGINE — No need to edit below unless customising
// ============================================================

function getAllGenres() {
  const set = new Set();
  MOVIES.forEach(m => m.genre.forEach(g => set.add(g)));
  return ["All", ...Array.from(set).sort()];
}

function renderMovieCard(movie) {
  const genreBadges = movie.genre.map(g =>
    `<span class="badge">${g}</span>`
  ).join("");
  const qualityBadges = movie.quality.map(q =>
    `<span class="quality-badge">${q}</span>`
  ).join("");
  const newBadge = movie.isNew ? `<span class="new-badge">NEW</span>` : "";
  return `
    <article class="movie-card" data-genre="${movie.genre.join(",")}" data-id="${movie.id}">
      <div class="movie-poster-wrap">
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
        ${newBadge}
        <div class="quality-overlay">${qualityBadges}</div>
      </div>
      <div class="movie-info">
        <h2 class="movie-title">
          <a href="movie.html?id=${movie.id}">${movie.title} (${movie.year})</a>
        </h2>
        <div class="movie-meta">
          <span class="meta-type">${movie.type}</span>
          <span class="meta-date">${movie.date}</span>
          <span class="meta-comments">💬 ${movie.comments}</span>
        </div>
        <div class="genre-badges">${genreBadges}</div>
        <p class="movie-desc">${movie.description}</p>
        <a href="movie.html?id=${movie.id}" class="btn-download">Download »</a>
      </div>
    </article>`;
}

function renderMovies(filter = "All", search = "") {
  const container = document.getElementById("movie-list");
  if (!container) return;
  const filtered = MOVIES.filter(m => {
    const matchGenre = filter === "All" || m.genre.includes(filter);
    const matchSearch = search === "" ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.genre.some(g => g.toLowerCase().includes(search.toLowerCase()));
    return matchGenre && matchSearch;
  });
  if (filtered.length === 0) {
    container.innerHTML = `<p class="no-results">No movies found. Try a different search or filter.</p>`;
    return;
  }
  container.innerHTML = filtered.map(renderMovieCard).join("");
}

function renderNav() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;
  nav.innerHTML = SITE_CONFIG.navLinks.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join("");
}

function renderCategories() {
  const bar = document.getElementById("category-bar");
  if (!bar) return;
  const cats = getAllGenres();
  bar.innerHTML = cats.map((c, i) =>
    `<button class="cat-btn${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
  bar.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const search = document.getElementById("search-input")?.value || "";
      renderMovies(btn.dataset.cat, search);
    });
  });
}

function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  const recent = [...MOVIES].sort((a, b) => b.comments - a.comments).slice(0, 5);
  sidebar.innerHTML = `
    <div class="widget">
      <h3 class="widget-title">🔥 Most Popular</h3>
      <ul class="widget-list">
        ${recent.map(m => `<li><a href="movie.html?id=${m.id}">${m.title} (${m.year})</a></li>`).join("")}
      </ul>
    </div>
    <div class="widget">
      <h3 class="widget-title">📂 Categories</h3>
      <ul class="widget-list">
        ${getAllGenres().filter(g => g !== "All").map(g =>
          `<li><a href="#" class="sidebar-cat" data-cat="${g}">${g}</a></li>`
        ).join("")}
      </ul>
    </div>
    <div class="widget">
      <h3 class="widget-title">ℹ️ About</h3>
      <p class="widget-text">${SITE_CONFIG.tagline}. Fast, compact, high-quality encodes for every connection speed.</p>
    </div>`;
  sidebar.querySelectorAll(".sidebar-cat").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll(".cat-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.cat === a.dataset.cat);
      });
      renderMovies(a.dataset.cat);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function renderMovieDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const movie = MOVIES.find(m => m.id === id);
  const container = document.getElementById("movie-detail");
  if (!container) return;
  if (!movie) {
    container.innerHTML = `<p class="no-results">Movie not found.</p>`;
    return;
  }
  const qualityBadges = movie.quality.map(q => `<span class="quality-badge">${q}</span>`).join("");
  const genreBadges = movie.genre.map(g => `<span class="badge">${g}</span>`).join("");
  const downloadLinks = movie.downloads.map(d =>
    `<a href="${d.url}" class="btn-dl-link">${d.label} <span class="dl-size">${d.size}</span></a>`
  ).join("");
  container.innerHTML = `
    <div class="detail-wrap">
      <div class="detail-poster-col">
        <img src="${movie.poster}" alt="${movie.title}" class="detail-poster">
        <div class="detail-quality">${qualityBadges}</div>
      </div>
      <div class="detail-info-col">
        <h1 class="detail-title">${movie.title} <span class="detail-year">(${movie.year})</span></h1>
        <div class="detail-meta">
          <span><strong>Type:</strong> ${movie.type}</span>
          <span><strong>Date:</strong> ${movie.date}</span>
          <span><strong>Comments:</strong> ${movie.comments}</span>
        </div>
        <div class="genre-badges">${genreBadges}</div>
        <p class="detail-desc">${movie.description}</p>
        <div class="download-section">
          <h3 class="dl-heading">⬇️ Download Links</h3>
          <div class="dl-links">${downloadLinks}</div>
        </div>
        <a href="index.html" class="btn-back">← Back to Home</a>
      </div>
    </div>`;
}

function initSearch() {
  const input = document.getElementById("search-input");
  const btn = document.getElementById("search-btn");
  if (!input) return;
  const doSearch = () => {
    const activeCat = document.querySelector(".cat-btn.active")?.dataset.cat || "All";
    renderMovies(activeCat, input.value.trim());
  };
  input.addEventListener("keyup", e => { if (e.key === "Enter") doSearch(); });
  btn?.addEventListener("click", doSearch);
}

function init() {
  // Set site name
  const logoEl = document.getElementById("site-logo");
  if (logoEl) logoEl.innerHTML = `${SITE_CONFIG.logoText}<span>${SITE_CONFIG.logoSpan}</span>`;
  const taglineEl = document.getElementById("site-tagline");
  if (taglineEl) taglineEl.textContent = SITE_CONFIG.tagline;
  document.title = SITE_CONFIG.siteName + " – " + SITE_CONFIG.tagline;
  const footerEl = document.getElementById("footer-text");
  if (footerEl) footerEl.textContent = SITE_CONFIG.footerText;

  renderNav();
  renderCategories();
  renderSidebar();
  renderMovies();
  renderMovieDetail();
  initSearch();
}

document.addEventListener("DOMContentLoaded", init);
