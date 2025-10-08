(function(){
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const search = document.getElementById('searchWorks');
  const worksList = document.getElementById('worksList');
  const quoteBtn = document.getElementById('nextQuote');
  const quoteAttribution = document.getElementById('quoteAttribution');

  // Tema (mörkt/ljust)
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme) root.setAttribute('data-theme', savedTheme);
  themeBtn.addEventListener('click', ()=>{
    const cur = root.getAttribute('data-theme');
    const next = cur === 'dark' ? '' : 'dark';
    if(next) root.setAttribute('data-theme', next);
    else root.removeAttribute('data-theme');
    localStorage.setItem('theme', next);
    themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
  });

  // Sök bland verk
  search.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    Array.from(worksList.children).forEach(li=>{
      const title = li.getAttribute('data-title').toLowerCase();
      li.style.display = title.includes(q) ? '' : 'none';
    });
  });

  // Citatrotation
  const quotes = [
    {text: 'Att få leva är att våga, att vandra med öppna ögon.', attr: '— Selma Lagerlöf'},
    {text: 'Man måste leva för att bli klok.', attr: '— Ur brev'},
    {text: 'Berättelsen börjar där hjärtat tar vägen.', attr: '— Selma Lagerlöf'}
  ];
  let qIdx = 0;
  const quoteBlock = document.querySelector('#quotes blockquote');
  function showQuote(i){
    const q = quotes[i % quotes.length];
    quoteBlock.textContent = `"${q.text}"`;
    quoteAttribution.textContent = q.attr;
  }
  quoteBtn.addEventListener('click', ()=>{
    qIdx = (qIdx+1) % quotes.length;
    showQuote(qIdx);
  });
  showQuote(qIdx);

  // Smooth scroll
  document.querySelectorAll('a[href^=\"#\"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
})();
