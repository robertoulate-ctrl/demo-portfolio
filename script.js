(function(){
  const root = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const greetButton = document.getElementById('greetButton');
  const taglineEl = document.getElementById('tagline');
  const aboutEl = document.getElementById('aboutText');
  const chipsEl = document.getElementById('keywordChips');
  const main = document.querySelector('main.site-main');
  const imageFilename = main?.getAttribute('data-image-filename') || '';

  // Theme: persist preference
  const THEME_KEY = 'rob-theme';
  function setTheme(theme){
    body.classList.remove('theme-light', 'theme-dark');
    body.classList.add(theme);
    localStorage.setItem(THEME_KEY, theme);
    themeToggle.textContent = theme === 'theme-light' ? '🌙' : '☀️';
  }
  const savedTheme = localStorage.getItem(THEME_KEY);
  if(savedTheme){
    setTheme(savedTheme);
  } else {
    // default light
    setTheme('theme-light');
  }
  themeToggle?.addEventListener('click', ()=>{
    const next = body.classList.contains('theme-light') ? 'theme-dark' : 'theme-light';
    setTheme(next);
  });

  // Greet button
  greetButton?.addEventListener('click', ()=>{
    const hours = new Date().getHours();
    const dayGreeting = hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening';
    alert(`${dayGreeting}! Thanks for visiting Rob\'s portfolio.`);
  });

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e)=>{
      const targetId = a.getAttribute('href')?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    });
  });

  // Extract keywords from image filename to auto-generate content
  function extractKeywords(filename){
    const base = filename.split('/').pop()?.split('.')[0] || '';
    const parts = base.split(/[-_]+/); // break hyphen/underscore separated words
    const stop = new Set(['and','the','of','a','an','in','landscape','vector','illustration','graphic']);
    const keywords = parts.filter(p => p && !stop.has(p)).slice(0, 10);
    return keywords;
  }

  function titleCase(word){
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  function generateCopyFromKeywords(keywords){
    const has = (k) => keywords.includes(k);
    const themes = [];
    if(has('highway') || has('road')) themes.push('routing');
    if(has('bridge')) themes.push('bridging-gaps');
    if(has('black') && has('white')) themes.push('clarity');
    if(has('sketch')) themes.push('from-sketch-to-system');

    const tagline = (()=>{
      if(themes.includes('bridging-gaps')) return 'Bridging gaps with clean, scalable code';
      if(themes.includes('routing')) return 'Building reliable routes through complex systems';
      if(themes.includes('clarity')) return 'Turning black-and-white ideas into clear solutions';
      return 'Designing systems that flow like well-planned roads';
    })();

    const aboutBits = [];
    if(themes.includes('routing')) aboutBits.push('I design APIs and architectures that prioritize flow and resilience.');
    if(themes.includes('bridging-gaps')) aboutBits.push('I connect services, teams, and ideas with pragmatic engineering.');
    if(themes.includes('from-sketch-to-system')) aboutBits.push('From quick sketches to production systems, I iterate with intention.');
    if(themes.includes('clarity')) aboutBits.push('I value clarity, reliability, and developer experience.');
    if(aboutBits.length === 0){
      aboutBits.push('I craft modern web experiences and backend services with an eye for simplicity.');
    }

    return { tagline, about: aboutBits.join(' ') };
  }

  const keywords = extractKeywords(imageFilename);
  const copy = generateCopyFromKeywords(keywords);
  if(taglineEl) taglineEl.textContent = copy.tagline;
  if(aboutEl) aboutEl.textContent = copy.about;

  // Chips
  if(chipsEl){
    chipsEl.innerHTML = '';
    const unique = Array.from(new Set(keywords));
    unique.forEach(k => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = titleCase(k);
      chipsEl.appendChild(span);
    });
  }

  // Featured projects modal-ish alert for demo
  const projectDetails = {
    interchange: 'Three-Way Interchange: A tri-level crossing modeled as event-driven services for high throughput and low latency.',
    bridge: 'Bridge Connector: Service bridge enabling safe migrations between legacy and new systems.',
    roadmap: 'Roadway Mapper: End-to-end route planning and observability for complex feature rollouts.'
  };
  document.querySelectorAll('.learn-more').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const key = btn.getAttribute('data-project');
      const msg = key && projectDetails[key] ? projectDetails[key] : 'More details coming soon.';
      alert(msg);
    });
  });

  // Year
  const yearEl = document.getElementById('year');
  if(yearEl){ yearEl.textContent = new Date().getFullYear().toString(); }
})();
