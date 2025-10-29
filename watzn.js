const API_KEY = 'f4e37d640e8f4f8eb7c75fe5ffbcdc34'; // ← Get from https://newsapi.org/register
const BASE_URL = 'https://newsapi.org/v2/top-headlines?';
const NEWS_GRID = document.getElementById('newsGrid');
const LOADING = document.getElementById('loading');
const SEARCH_INPUT = document.getElementById('searchInput');
const SEARCH_BTN = document.getElementById('searchBtn');
let currentCategory = 'general';

// Sample fallback news
const FALLBACK_NEWS = [
    {title: "Breaking: Welcome to Watch Zone!", description: "Your ultimate news destination is live! 🚀", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", source: "Watch Zone", publishedAt: "2025-10-29"},
    // Add more...
];

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.nav-link.active').classList.remove('active');
        link.classList.add('active');
        currentCategory = link.dataset.category;
        fetchNews(currentCategory);
    });
});

// Mobile menu
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Search
SEARCH_BTN.addEventListener('click', searchNews);
SEARCH_INPUT.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchNews();
});

async function fetchNews(category = 'general', query = '') {
    LOADING.style.display = 'block';
    NEWS_GRID.innerHTML = '';
    
    try {
        const params = new URLSearchParams({
            country: 'us',
            category: category,
            apiKey: API_KEY,
            pageSize: 12
        });
        
        if (query) params.set('q', query);
        
        const response = await fetch(`${BASE_URL}${params}`);
        const data = await response.json();
        
        if (data.articles && data.articles.length > 0) {
            displayNews(data.articles);
        } else {
            displayNews(FALLBACK_NEWS);
        }
    } catch (error) {
        console.error('API Error:', error);
        displayNews(FALLBACK_NEWS);
    } finally {
        LOADING.style.display = 'none';
    }
}

function displayNews(articles) {
    articles.forEach(article => {
        const card = createNewsCard(article);
        NEWS_GRID.appendChild(card);
    });
}

function createNewsCard(article) {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
        <img class="news-image" src="${article.urlToImage || 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400'}" 
             alt="${article.title}" onerror="this.src='https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400'">
        <div class="news-content">
            <div class="news-source">${article.source?.name || 'Watch Zone'}</div>
            <h3 class="news-title">${article.title}</h3>
            <p class="news-desc">${article.description || 'Read more for full story...'}</p>
            <div class="news-time">${new Date(article.publishedAt).toLocaleDateString()}</div>
        </div>
    `;
    
    card.addEventListener('click', () => {
        window.open(article.url, '_blank');
    });
    
    return card;
}

function searchNews() {
    const query = SEARCH_INPUT.value.trim();
    if (query) {
        fetchNews('general', query);
    }
}

// Load initial news
fetchNews();

// Auto-refresh every 10 minutes
setInterval(() => fetchNews(currentCategory), 600000);
fetch('https://newsapi.org/v2/top-headlines?country=us&category=general&apiKey=f4e37d640e8f4f8eb7c75fe5ffbcdc34')
  .then(res => res.json())
  .then(data => console.log(data));