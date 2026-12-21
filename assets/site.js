const page=document.documentElement,themeBtn=document.getElementById('theme');
function updateTheme(){
  const dark=page.dataset.theme==='dark';
  themeBtn.setAttribute('aria-pressed',dark);
  themeBtn.title=page.lang==='ru'?(dark?'Светлая тема':'Тёмная тема'):(dark?'Light theme':'Dark theme');
  if(typeof draw==='function'&&page.classList.contains('atlas-ready'))draw();
}
function restoreTheme(){
  try{page.dataset.theme=localStorage.getItem('vault-theme')||page.dataset.theme}catch{}
  updateTheme();
}
if(themeBtn){
 themeBtn.hidden=false;restoreTheme();
 themeBtn.onclick=()=>{
  page.dataset.theme=page.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('vault-theme',page.dataset.theme)}catch{}
  updateTheme();
 };
 window.addEventListener('pageshow',restoreTheme);
 window.addEventListener('storage',restoreTheme);
}
try{localStorage.setItem('valiev.siteLanguage',page.lang)}catch{}
