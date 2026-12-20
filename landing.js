document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.site-nav')?.classList.toggle('open'));
document.querySelectorAll('.site-nav a').forEach(link=>link.addEventListener('click',()=>document.querySelector('.site-nav')?.classList.remove('open')));
