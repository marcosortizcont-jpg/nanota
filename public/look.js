/* aplica a cor e o tema escolhidos no NaNota antes de desenhar a página */
(function(){try{var l=JSON.parse(localStorage.getItem('nanota.look')||'{}');var d=document.documentElement;d.setAttribute('data-accent',l.accent||'verde');d.setAttribute('data-theme',l.theme||'dark');
var m=document.querySelector('meta[name=theme-color]');if(m)m.content=(l.theme==='light')?'#f2f3ee':'#0c100d'}catch(e){document.documentElement.setAttribute('data-accent','verde')}})();
