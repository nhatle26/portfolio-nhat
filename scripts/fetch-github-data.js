const fs = require('fs');
const path = require('path');

const GITHUB_USER = 'nhatle26';
const DEFAULT_PINNED_REPOS = [
    { owner: 'VIP-lacland', repo: 'library-management-system' },
    { owner: 'nhatle26', repo: 'Project-BasicWebsite' },
    { owner: 'nhatle26', repo: 'FoodHUB' },
    { owner: 'nhatle26', repo: 'PHP-project' }
];

function getPinnedReposFromHtml() {
    try {
        const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
        const match = html.match(/data-pinned-repos="([^"]*)"/);
        if (!match || !match[1]) return DEFAULT_PINNED_REPOS;
        const parsed = match[1]
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
            .map(entry => {
                if (entry.includes('/')) {
                    const [owner, repo] = entry.split('/');
                    return owner && repo ? { owner: owner.trim(), repo: repo.trim() } : null;
                }
                return { owner: GITHUB_USER, repo: entry };
            })
            .filter(Boolean);
        return parsed.length > 0 ? parsed : DEFAULT_PINNED_REPOS;
    } catch {
        return DEFAULT_PINNED_REPOS;
    }
}

const PINNED_REPOS = getPinnedReposFromHtml();

const headers = {
    'User-Agent': 'Portfolio-Builder',
    'Accept': 'application/vnd.github+json'
};

if (process.env.GH_TOKEN) {
    headers['Authorization'] = `token ${process.env.GH_TOKEN}`;
}

async function fetchGitHub(url) {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
    return res.json();
}

function formatLangNames(langObj) {
    if (!langObj) return "";
    return Object.entries(langObj)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name]) => name)
        .join(" · ");
}

async function getRepoData(owner, repoName) {
    const repo = await fetchGitHub(`https://api.github.com/repos/${owner}/${repoName}`);
    const langs = await fetchGitHub(repo.languages_url).catch(() => ({}));
    return {
        ...repo,
        formattedLangs: formatLangNames(langs)
    };
}

async function main() {
    try {
        console.log('Fetching GitHub profile...');
        const profile = await fetchGitHub(`https://api.github.com/users/${GITHUB_USER}`);

        console.log('Fetching pinned repositories...');
        const pinnedResults = await Promise.allSettled(
            PINNED_REPOS.map(item => getRepoData(item.owner, item.repo))
        );
        const pinned = pinnedResults
            .filter(r => r.status === 'fulfilled')
            .map(r => r.value);

        console.log('Fetching other repositories...');
        const allRepos = await fetchGitHub(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=50`);
        
        const pinnedKeys = new Set([
            ...PINNED_REPOS.map(p => `${p.owner}/${p.repo}`.toLowerCase()),
            ...pinned.map(p => p.full_name.toLowerCase())
        ]);
        const filteredOthers = allRepos
            .filter(r => !pinnedKeys.has(r.full_name.toLowerCase()))
            .slice(0, 12);

        const others = await Promise.all(
            filteredOthers.map(async (r) => {
                const langs = await fetchGitHub(r.languages_url).catch(() => ({}));
                return {
                    ...r,
                    formattedLangs: formatLangNames(langs)
                };
            })
        );

        const data = {
            profile,
            pinned,
            others,
            lastUpdated: new Date().toISOString()
        };

        const dir = path.resolve(__dirname, '../assets/data');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        fs.writeFileSync(
            path.join(dir, 'github-data.json'),
            JSON.stringify(data, null, 2)
        );

        console.log('Success: GitHub data saved to assets/data/github-data.json');
    } catch (error) {
        console.error('Error fetching GitHub data:', error);
        process.exit(1);
    }
}

main();