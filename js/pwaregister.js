/* static/js/pwaregister.js - registers service worker and prompts for install */
(function(){
    if('serviceWorker' in navigator){
        navigator.serviceWorker.register('/sw.js').then(()=>{
            console.log('SW registered');
        }).catch(()=>{});
    }

    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e)=>{
        e.preventDefault();
        deferredPrompt = e;
        const btn = document.getElementById('install-btn');
        if(btn) btn.classList.remove('hidden');
        window.showInstallPrompt = function(){ if(deferredPrompt){ deferredPrompt.prompt(); deferredPrompt.userChoice.then(()=>{ deferredPrompt=null; }); } };
    });
})();
