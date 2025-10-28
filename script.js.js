// Theme Management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        this.bindEvents();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateThemeIcon(theme);
    }

    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.theme);
    }

    bindEvents() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
}

// Search Functionality
class SearchManager {
    constructor() {
        this.tools = [
            { name: 'Character Counter', url: 'tools/character-counter.html', keywords: ['character', 'count', 'length'] },
            { name: 'Word Counter', url: 'tools/word-counter.html', keywords: ['word', 'count', 'words'] },
            { name: 'Case Converter', url: 'tools/case-converter.html', keywords: ['case', 'convert', 'uppercase', 'lowercase'] }
        ];
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const searchInput = document.querySelector('.search-input');
        const searchBtn = document.querySelector('.search-btn');

        if (searchInput && searchBtn) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }
    }

    handleSearch(query) {
        // Real-time search suggestions could be implemented here
        console.log('Search query:', query);
    }

    performSearch() {
        const query = document.querySelector('.search-input').value.toLowerCase();
        const matchedTool = this.tools.find(tool => 
            tool.name.toLowerCase().includes(query) || 
            tool.keywords.some(keyword => keyword.includes(query))
        );

        if (matchedTool) {
            window.location.href = matchedTool.url;
        } else {
            alert('No tool found matching your search. Please try another term.');
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new SearchManager();
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});