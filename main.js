const menu = document.querySelector('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'Zamknij':'Menu';
}
document.addEventListener('click',e=>toggleMenu(e.target===menu && menu.getAttribute('aria-expanded')==='false'));
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)});

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.remove('hidden');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section').forEach(section=>{
    section.classList.add('hidden');
    reveal.observe(section);
  });
}

