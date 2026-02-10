/* static/js/notifications.js - simple in-page notifications */
(function(){
    function createContainer(){
        let c = document.getElementById('site-notifications');
        if(!c){ c = document.createElement('div'); c.id = 'site-notifications'; c.style.position='fixed'; c.style.right='1rem'; c.style.top='1rem'; c.style.zIndex=9999; document.body.appendChild(c); }
        return c;
    }

    function notify(message, opts={type:'info', timeout:4000}){
        const c = createContainer();
        const el = document.createElement('div');
        el.className = 'card';
        el.style.marginBottom = '0.5rem';
        el.innerText = message;
        if(opts.type === 'error') el.style.borderLeft = '4px solid var(--error-color)';
        if(opts.type === 'success') el.style.borderLeft = '4px solid var(--success-color)';
        c.appendChild(el);
        setTimeout(()=>{ el.remove(); }, opts.timeout);
    }

    window.notify = notify;
})();
