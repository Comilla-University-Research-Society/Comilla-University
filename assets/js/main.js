(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }
  // Active link highlight across pages
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path){ a.classList.add('active'); }
  });
  // Footer year
  const y = document.getElementById('year');
  if(y){ y.textContent = new Date().getFullYear(); }
  // Event filtering
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.event');
  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(c=>c.classList.remove('active'));
    ch.classList.add('active');
    const filter = ch.dataset.filter;
    cards.forEach(card => {
      if(filter === 'all' || (card.dataset.tags||'').includes(filter)){
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }));
})();
