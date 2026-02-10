/* static/js/interactions.js - small UI helpers and progressive enhancements */
(function(){
    document.addEventListener('click', function(e){
        const t = e.target;
        if(t.matches('[data-toggle="collapse"]')){
            const target = document.querySelector(t.getAttribute('data-target'));
            if(target) target.classList.toggle('hidden');
        }
        if(t.matches('[data-toggle="theme"]')){
            if(window.toggleTheme) window.toggleTheme();
        }
    });
})();
