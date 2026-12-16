const root=document.documentElement;
const themeButton=document.getElementById('themeToggle');
function setTheme(theme){
  root.setAttribute('data-theme',theme);
  const isLight=theme==='light';
  if(themeButton){
    themeButton.querySelector('.theme-icon').textContent=isLight?'☾':'☼';
    themeButton.querySelector('.theme-label').textContent=isLight?'Dark mode':'Light mode';
    themeButton.setAttribute('aria-label',isLight?'Switch to dark theme':'Switch to light theme');
  }
}
if(themeButton) themeButton.addEventListener('click',()=>setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark'));
const menuButton=document.getElementById('menuToggle'),nav=document.getElementById('nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{nav.classList.toggle('open');menuButton.setAttribute('aria-label',nav.classList.contains('open')?'Close menu':'Open menu');});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
}
setTheme(root.getAttribute('data-theme')==='light'?'light':'dark');
