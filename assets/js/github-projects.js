(function () {
  "use strict";

  function tr(key, fallback) {
    if (typeof PortfolioI18n !== "undefined" && PortfolioI18n.t) {
      const s = PortfolioI18n.t(key);
      if (s && s !== key) return s;
    }
    return fallback !== undefined ? fallback : key;
  }

  function escapeHtml(str) {
    if (str == null) return "";
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  /* GitHub API + ngôn ngữ theo repo (không hiển thị %) */
  const projectsSection = document.querySelector("[data-github-user]");
  const GITHUB_USER = projectsSection?.dataset.githubUser || "nhatle26";
  const pinnedReposRaw = projectsSection?.dataset.pinnedRepos || "";

  function parsePinnedRepos(raw) {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((entry) => {
        if (entry.includes("/")) {
          const idx = entry.indexOf("/");
          const owner = entry.slice(0, idx).trim();
          const repo = entry.slice(idx + 1).trim();
          if (!owner || !repo) return null;
          return { owner, repo, key: `${owner}/${repo}`.toLowerCase() };
        }
        return { owner: GITHUB_USER, repo: entry, key: `${GITHUB_USER}/${entry}`.toLowerCase() };
      })
      .filter(Boolean);
  }

  const pinnedItems = parsePinnedRepos(pinnedReposRaw);
  const pinnedRepoSet = new Set(pinnedItems.map((p) => p.key));

  const langCache = new Map();

  function formatLangNames(langObj) {
    if (!langObj || typeof langObj !== "object") return "";
    return Object.entries(langObj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name]) => name)
      .join(" · ");
  }

  async function fetchLanguagesFormatted(owner, repo) {
    const key = `${owner}/${repo}`;
    if (langCache.has(key)) return langCache.get(key);
    try {
      const r = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`
      );
      if (!r.ok) {
        langCache.set(key, null);
        return null;
      }
      const data = await r.json();
      const s = formatLangNames(data) || null;
      langCache.set(key, s);
      return s;
    } catch {
      langCache.set(key, null);
      return null;
    }
  }

  function applyLocaleToDocument() {
    if (typeof PortfolioI18n === "undefined" || !PortfolioI18n.apply) return;
    const lang = document.documentElement.getAttribute("lang") || "en";
    PortfolioI18n.apply(lang);
  }

  const GITHUB_CACHE_KEY = "portfolio-gh-live-cache";
  const GITHUB_STALE_MS = 90 * 60 * 1000; // 1.5 hours
  let latestGitHubData = null;

  function getRepoDescription(repo) {
    const key = `repo.desc.${repo.name}`;
    const custom = tr(key, "");
    if (custom && custom !== key) return custom;
    if (repo.description && repo.description.trim()) return repo.description.trim();
    return tr("github.no_desc");
  }

  function orderAndSplitRepos(allRepos, existingPinned) {
    const byKey = new Map();
    [...(existingPinned || []), ...(allRepos || [])].forEach((r) => {
      if (r && r.full_name) {
        byKey.set(r.full_name.toLowerCase(), r);
      }
      if (r && r.name) {
        byKey.set(`${GITHUB_USER}/${r.name}`.toLowerCase(), r);
      }
    });

    const pinned = [];
    const usedIds = new Set();

    pinnedItems.forEach((item) => {
      const match =
        byKey.get(item.key) ||
        [...byKey.values()].find((r) => r.name && r.name.toLowerCase() === item.repo.toLowerCase());
      if (match && !usedIds.has(match.id)) {
        pinned.push(match);
        usedIds.add(match.id);
      }
    });

    const others = (allRepos || [])
      .filter((r) => r && !usedIds.has(r.id) && !pinnedRepoSet.has((r.full_name || "").toLowerCase()))
      .sort((a, b) => new Date(b.pushed_at || b.updated_at || 0) - new Date(a.pushed_at || a.updated_at || 0));

    return { pinned, others };
  }

  function renderGitHubData(data) {
    const profileEl = document.getElementById("githubProfile");
    const reposEl = document.getElementById("githubRepos");
    const pinnedEl = document.getElementById("pinnedRepos");
    if (!profileEl || !reposEl || !pinnedEl || !data) return;

    const { profile } = data;
    const { pinned, others } = orderAndSplitRepos(
      [...(data.pinned || []), ...(data.others || [])],
      data.pinned || []
    );

    const locationHtml = profile.location
      ? `<span><i class="ph ph-map-pin"></i> ${escapeHtml(profile.location)}</span>`
      : "";
    const bioHtml =
      profile.bio && profile.bio.trim()
        ? `<p class="github-bio">${escapeHtml(profile.bio.trim())}</p>`
        : "";
    profileEl.innerHTML = `
      <div class="github-profile-inner">
        <a href="${escapeHtml(profile.html_url)}" target="_blank" rel="noopener noreferrer">
          <img class="github-avatar" src="${escapeHtml(profile.avatar_url)}" alt="" width="72" height="72" loading="lazy" decoding="async">
          <p class="github-login" style="margin-top:0.75rem">@${escapeHtml(profile.login)}</p>
        </a>
        ${bioHtml}
        <div class="github-meta">
          <span><i class="ph ph-folder-open"></i> ${Number(profile.public_repos) || 0} ${escapeHtml(tr("github.repos_count"))}</span>
          ${locationHtml}
        </div>
        <a class="github-open" href="${escapeHtml(profile.html_url)}" target="_blank" rel="noopener noreferrer"><i class="ph ph-github-logo"></i> ${escapeHtml(tr("github.open_btn"))}</a>
      </div>
    `;

    pinnedEl.innerHTML = "";
    pinned.forEach((repo) => {
      const langBadge = (repo.language || "Project").toUpperCase();
      const desc = getRepoDescription(repo);
      const div = document.createElement("div");
      div.innerHTML = `
        <a href="${escapeHtml(repo.html_url)}" class="repo-card repo-card--pinned" target="_blank" rel="noopener noreferrer">
          <span class="repo-card-badge mono">${escapeHtml(langBadge)} · ${escapeHtml(tr("projects.pinned.tag"))}</span>
          <span class="repo-card-name">${escapeHtml(repo.name)}</span>
          <p class="repo-card-desc">${escapeHtml(desc)}</p>
          <div class="repo-lang-row"><span class="repo-lang-key" data-i18n="github.langs">${escapeHtml(tr("github.langs"))}</span> <span class="repo-lang-val mono">${escapeHtml(repo.formattedLangs || repo.language || "—")}</span></div>
          <div class="repo-card-meta"><span><i class="ph ph-github-logo"></i> ${escapeHtml(repo.full_name)}</span></div>
        </a>`;
      pinnedEl.appendChild(div.firstElementChild);
    });

    reposEl.innerHTML = "";
    if (others.length === 0) {
      reposEl.innerHTML = `<p class="repos-status">${escapeHtml(tr("github.empty"))}</p>`;
    } else {
      others.forEach((repo) => {
        const desc = getRepoDescription(repo);
        const a = document.createElement("a");
        a.href = repo.html_url;
        a.className = "repo-card";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <span class="repo-card-name">${escapeHtml(repo.name)}</span>
          <p class="repo-card-desc">${escapeHtml(desc)}</p>
          <div class="repo-lang-row"><span class="repo-lang-key" data-i18n="github.langs">${escapeHtml(tr("github.langs"))}</span> <span class="repo-lang-val mono">${escapeHtml(repo.formattedLangs || repo.language || "—")}</span></div>
          <div class="repo-card-meta">
            <span><i class="ph ph-code"></i> ${repo.language ? escapeHtml(repo.language) : "—"}</span>
            <span><i class="ph ph-star"></i> ${repo.stargazers_count}</span>
          </div>`;
        reposEl.appendChild(a);
      });
    }
  }

  async function fetchLiveGitHubData() {
    try {
      const cachedRaw = localStorage.getItem(GITHUB_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && cached.lastUpdated && Date.now() - new Date(cached.lastUpdated).getTime() < GITHUB_STALE_MS) {
          return cached;
        }
      }
    } catch {
      /* ignore cache errors */
    }

    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos?sort=updated&per_page=30`)
    ]);
    if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");

    const profile = await profileRes.json();
    const allRepos = await reposRes.json();

    const pinnedResults = await Promise.allSettled(
      pinnedItems.map(async (item) => {
        const existing = allRepos.find((r) => r.full_name.toLowerCase() === item.key);
        const repo = existing || (await fetch(`https://api.github.com/repos/${encodeURIComponent(item.owner)}/${encodeURIComponent(item.repo)}`).then((r) => (r.ok ? r.json() : null)));
        if (!repo) return null;
        const langs = await fetchLanguagesFormatted(repo.owner?.login || item.owner, repo.name);
        return { ...repo, formattedLangs: langs || repo.language || "" };
      })
    );
    const pinned = pinnedResults.filter((r) => r.status === "fulfilled" && r.value).map((r) => r.value);
    const pinnedIds = new Set(pinned.map((r) => r.id));
    const others = allRepos
      .filter((r) => !pinnedIds.has(r.id))
      .map((r) => ({ ...r, formattedLangs: r.language || "" }));

    const liveData = {
      profile,
      pinned,
      others,
      lastUpdated: new Date().toISOString()
    };

    try {
      localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(liveData));
    } catch {
      /* ignore storage quota */
    }
    return liveData;
  }

  async function loadGitHubData() {
    const profileEl = document.getElementById("githubProfile");
    const reposEl = document.getElementById("githubRepos");
    const pinnedEl = document.getElementById("pinnedRepos");
    if (!profileEl || !reposEl || !pinnedEl) return;

    try {
      const response = await fetch("assets/data/github-data.json");
      if (!response.ok) throw new Error("Local data not found");
      const data = await response.json();
      latestGitHubData = data;
      renderGitHubData(data);

      const lastUpdatedMs = data.lastUpdated ? new Date(data.lastUpdated).getTime() : 0;
      if (!lastUpdatedMs || Date.now() - lastUpdatedMs > GITHUB_STALE_MS) {
        fetchLiveGitHubData()
          .then((liveData) => {
            if (liveData && liveData.profile) {
              latestGitHubData = liveData;
              renderGitHubData(liveData);
            }
          })
          .catch(() => {
            /* keep local JSON fallback */
          });
      }
    } catch {
      try {
        const liveData = await fetchLiveGitHubData();
        latestGitHubData = liveData;
        renderGitHubData(liveData);
      } catch {
        if (pinnedEl) pinnedEl.innerHTML = `<p class="repos-status">${escapeHtml(tr("github.error"))}</p>`;
        profileEl.innerHTML = `<div class="github-error">${escapeHtml(tr("github.error"))} <a href="https://github.com/${escapeHtml(GITHUB_USER)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tr("github.open_profile"))}</a></div>`;
        reposEl.innerHTML = `<div class="repos-error">${escapeHtml(tr("github.error_repos"))} <a href="https://github.com/${escapeHtml(GITHUB_USER)}?tab=repositories" target="_blank" rel="noopener noreferrer">github.com/${escapeHtml(GITHUB_USER)}</a></div>`;
      }
    }
  }

  loadGitHubData();

  document.addEventListener("localechange", () => {
    if (latestGitHubData) {
      renderGitHubData(latestGitHubData);
    }
    const loading = document.querySelector("#githubRepos .repos-loading");
    if (loading && loading.dataset.i18n) {
      loading.textContent = tr("github.loading");
    }
  });

})();
