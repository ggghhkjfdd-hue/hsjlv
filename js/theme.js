/* static/js/theme.js - handles light/dark theme toggling and persistence */
(function(){
    const STORAGE_KEY = 'mashhadati:theme';
    const html = document.documentElement;

    function applyTheme(theme){
        if(theme === 'light'){
            html.classList.remove('theme-dark');
            html.classList.add('theme-light');
        } else {
            html.classList.remove('theme-light');
            html.classList.add('theme-dark');
        }
    }

    function getStored(){
        try { return localStorage.getItem(STORAGE_KEY); } catch(e){ return null; }
    }

    function setStored(theme){
        try { localStorage.setItem(STORAGE_KEY, theme); } catch(e){}
    }

    // Init
    const preferred = getStored() || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    applyTheme(preferred);

    // Expose toggle
    window.toggleTheme = function(){
        const current = document.documentElement.classList.contains('theme-light') ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next); setStored(next);
    };
})();
