(() => {
  if (window.__codeverseStarted) return;
  window.__codeverseStarted = true;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canMove = () => !reduced.matches && !document.body.classList.contains('motion-off');
  const store = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const saved = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

  const projects = [
    {name:'DocuMind AI', subtitle:'The knowledge portal', category:'AI', description:'Offline-first document question answering using local LLMs and retrieval-augmented generation.', stack:'Python · FastAPI · React · Ollama · ChromaDB', repo:'DocuMind.ai', accent:'#ed173d', architecture:'PDF parsing → embeddings → vector retrieval → local LLM → grounded answer', notes:'Supports LAN deployment and learning materials, speech synthesis and transcription.'},
    {name:'MLOps Lab', subtitle:'The experiment protocol', category:'AI', description:'Model training, experiment tracking, serving, drift monitoring and agent evaluation.', stack:'MLflow · FastAPI · Evidently · Pytest', repo:'mlops-data-science-agentic-ai', accent:'#2855ff', architecture:'Training → MLflow tracking → model registry → serving → drift monitoring', notes:'CV reports logistic regression F1 of 0.6599 and ROC-AUC of 0.8614 for customer churn prediction.'},
    {name:'SteelDefectNet', subtitle:'Beyond human vision', category:'AI', description:'Industrial steel surface defect classification using CNNs.', stack:'PyTorch · CNN · Optuna', repo:'SteelDefectNet', accent:'#ffdf4d', architecture:'NEU dataset → augmentation → CNN → tuning → evaluation', notes:'Evaluated six defect classes using the NEU dataset of 1,800 images.'},
    {name:'Text2SQL', subtitle:'The database decoder', category:'AI', description:'Schema-aware natural language to SQL with validation and error recovery.', stack:'Python · Gemini · PostgreSQL', repo:'Text2SQL', accent:'#d95caa', architecture:'Question → schema-aware prompt → SQL validation → SELECT execution → JSON', notes:'Includes SELECT-only enforcement, dangerous keyword checks and query correction.'},
    {name:'Customer API', subtitle:'The system architect', category:'Software', description:'Layered REST APIs for customers, orders, products and other business entities.', stack:'FastAPI · SQLAlchemy · PostgreSQL · Docker', repo:'customer_api', accent:'#33dfd0', architecture:'Request → routing → validation → CRUD → database', notes:'Includes asynchronous operations, structured logging and OpenAPI documentation.'},
    {name:'Task Management', subtitle:'Order from chaos', category:'Software', description:'MERN application with authentication and protected task management.', stack:'MongoDB · Express · React · Node.js', repo:'task-management', accent:'#79cf9a', architecture:'React UI → Express middleware → controller → MongoDB', notes:'Supports task CRUD, authenticated routes, schema validation and error handling.'}
  ];
  const powers = [
    {name:'Web Engineering', tools:'React · TypeScript · FastAPI · Node.js · Express', detail:'Building maintainable full-stack applications and backend systems.', color:'#ed173d'},
    {name:'Machine Learning', tools:'PyTorch · Scikit-learn · CNNs · Optuna', detail:'Learning patterns from data and evaluating predictive models.', color:'#ffdf4d'},
    {name:'Generative AI', tools:'LLMs · RAG · Agents · Ollama · ChromaDB', detail:'Connecting retrieval, language models and intelligent applications.', color:'#9b72db'},
    {name:'Speech AI', tools:'NLP · Speech Processing · Self-Supervised Learning', detail:'Exploring accent recognition and pronunciation assessment for Nepali speech.', color:'#33dfd0'},
    {name:'Infrastructure', tools:'Docker · MLflow · PostgreSQL · Git · Qdrant', detail:'Supporting reproducible experiments and reliable software systems.', color:'#79cf9a'}
  ];
  const dialogues = {
    home:['Welcome to my universe! I’m Sandesh, a developer and AI researcher.','Choose a chapter or scroll to explore.'],
    origin:['My journey began with curiosity and code.','Explore the story behind the developer.'],
    powers:['Here are the tools I use to build intelligent systems.','Pick a power to learn more.'],
    missions:['These are my engineering and AI projects.','Open a comic issue to see its architecture.'],
    lab:['My research explores low-resource Nepali speech and multilingual AI.','Welcome to the research dimension!'],
    journey:['Every experience has shaped my professional journey.','Follow the timeline to uncover milestones.'],
    contact:['Interested in building something together?','Send a message or connect on GitHub and LinkedIn.']
  };

  function cover(project, index) {
    const motifs = [
      '<path d="M102 38h100l34 34v113H102Z" fill="#f4f0e8" stroke="#0a0a0c" stroke-width="5"/><path d="M202 38v34h34M123 99h90m-90 23h90m-90 23h58" fill="none" stroke="#0a0a0c" stroke-width="4"/><circle cx="248" cy="136" r="35" fill="#2855ff" stroke="#0a0a0c" stroke-width="5"/><path d="m263 160 32 27" stroke="#0a0a0c" stroke-width="8"/>',
      '<path d="M77 177V46m0 131h209M92 154l43-45 37 21 38-70 49 31" fill="none" stroke="#f4f0e8" stroke-width="7"/><circle cx="210" cy="60" r="12" fill="#ffdf4d" stroke="#0a0a0c" stroke-width="4"/>',
      '<rect x="102" y="42" width="156" height="135" fill="#f4f0e8" stroke="#0a0a0c" stroke-width="5"/><g fill="#18181d"><rect x="118" y="57" width="35" height="31"/><rect x="160" y="57" width="35" height="31"/><rect x="202" y="57" width="35" height="31"/><rect x="118" y="96" width="35" height="31"/><rect x="160" y="96" width="35" height="31"/><rect x="202" y="96" width="35" height="31"/></g><circle cx="178" cy="112" r="50" fill="none" stroke="#ed173d" stroke-width="8"/>',
      '<ellipse cx="180" cy="66" rx="70" ry="29" fill="#f4f0e8" stroke="#0a0a0c" stroke-width="5"/><path d="M110 66v78q70 53 140 0V66M110 106q70 50 140 0" fill="#f4f0e8" stroke="#0a0a0c" stroke-width="5"/><path d="m65 115-20-20 20-20m230 0 20 20-20 20" fill="none" stroke="#fff" stroke-width="8"/>',
      '<rect x="144" y="38" width="72" height="48" fill="#0a0a0c" stroke="#f4f0e8" stroke-width="4"/><rect x="48" y="135" width="72" height="48" fill="#0a0a0c" stroke="#f4f0e8" stroke-width="4"/><rect x="240" y="135" width="72" height="48" fill="#0a0a0c" stroke="#f4f0e8" stroke-width="4"/><path d="M180 86v24H84v25m96-25h96v25" fill="none" stroke="#f4f0e8" stroke-width="5"/>',
      '<rect x="100" y="35" width="160" height="154" fill="#f4f0e8" stroke="#0a0a0c" stroke-width="5"/><path d="m121 72 12 12 20-28m-32 70 12 12 20-28m20-40h65m-65 54h65" fill="none" stroke="#0a0a0c" stroke-width="5"/>'
    ];
    return `<svg class="cover" viewBox="0 0 360 220" role="img" aria-label="Comic artwork for ${escapeHTML(project.name)}"><defs><pattern id="dots${index}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#0a0a0c" opacity=".3"/></pattern></defs><rect width="360" height="220" fill="${project.accent}"/><path d="M0 0H360L0 220Z" fill="#0a0a0c" opacity=".37"/><rect width="360" height="220" fill="url(#dots${index})"/><g stroke="#f4f0e8" stroke-width="2" opacity=".3">${Array.from({length:12},(_,ray)=>`<path d="M180 110L${180+Math.cos(ray*Math.PI/6)*400} ${110+Math.sin(ray*Math.PI/6)*400}"/>`).join('')}</g>${motifs[index]}<rect x="11" y="10" width="65" height="31" fill="#ffdf4d" stroke="#0a0a0c" stroke-width="3"/><text x="43" y="31" text-anchor="middle" font-size="13" font-weight="bold" fill="#0a0a0c">#00${index+1}</text><path d="M0 190H360V220H0Z" fill="#0a0a0c"/><text x="180" y="210" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">${escapeHTML(project.subtitle.toUpperCase())}</text></svg>`;
  }
  const grid = $('#project-grid');
  grid.innerHTML = projects.map((project, index) => `<article class="project" data-category="${project.category}" style="--accent:${project.accent}"><span class="file-index">ISSUE #00${index+1} / ${project.category.toUpperCase()}</span>${cover(project,index)}<h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p><small>${escapeHTML(project.stack)}</small><button data-project="${index}">Read issue ↗</button></article>`).join('');

  const dialog = $('#issue-dialog');
  let openButton;
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project]');
    if (!button) return;
    openButton = button;
    const index = Number(button.dataset.project);
    const project = projects[index];
    $('#issue-content').innerHTML = `${cover(project,index)}<span class="file-index">ISSUE #00${index+1} / ${project.category.toUpperCase()}</span><h2>${escapeHTML(project.name)}</h2><p>${escapeHTML(project.description)}</p><h3>Architecture</h3><div class="narration">${escapeHTML(project.architecture)}</div><h3>Implementation notes</h3><p>${escapeHTML(project.notes)}</p><p class="muted">${escapeHTML(project.stack)}</p><a class="btn" href="https://github.com/Creative-Sandesh/${encodeURIComponent(project.repo)}" target="_blank" rel="noopener noreferrer">View repository ↗</a>`;
    dialog.showModal();
  });
  $('#close-issue').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => openButton?.focus());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  $$('[data-filter]').forEach((button) => button.addEventListener('click', () => {
    $$('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    $$('.project').forEach((project) => { project.hidden = button.dataset.filter !== 'All' && project.dataset.category !== button.dataset.filter; });
  }));

  const points = powers.map((_, index) => [200 + Math.sin(index*Math.PI*2/5)*140, 195 - Math.cos(index*Math.PI*2/5)*140]);
  $('#webmap').innerHTML = `<g stroke="#77768b" fill="none">${[.25,.5,.75,1].map((radius) => `<polygon points="${points.map(([x,y]) => `${200+(x-200)*radius},${195+(y-195)*radius}`).join(' ')}"/>`).join('')}${points.map(([x,y]) => `<path d="M200 195L${x} ${y}"/>`).join('')}</g><circle cx="200" cy="195" r="43" fill="#0a0a0c" stroke="#ed173d" stroke-width="4"/><text x="200" y="205" text-anchor="middle" fill="#fff" font-size="28" font-weight="bold">SB</text>${points.map(([x,y],index) => `<g class="node" data-power="${index}"><circle cx="${x}" cy="${y}" r="31" fill="${powers[index].color}" stroke="#0a0a0c" stroke-width="4"/><text x="${x}" y="${y+6}" font-size="18" text-anchor="middle" fill="#0a0a0c" font-weight="bold">0${index+1}</text></g>`).join('')}`;
  $('#power-buttons').innerHTML = powers.map((power,index) => `<button data-power="${index}" aria-pressed="false">0${index+1} / ${power.name}</button>`).join('');
  function selectPower(index) {
    const power = powers[index];
    $('#power-detail').innerHTML = `<span class="tag">POWER 0${index+1}</span><h3>${escapeHTML(power.name)}</h3><p>${escapeHTML(power.detail)}</p><p class="muted">${escapeHTML(power.tools)}</p>`;
    $$('[data-power]').forEach((item) => {
      const active = Number(item.dataset.power) === index;
      item.classList.toggle('active', active);
      if (item.tagName === 'BUTTON') item.setAttribute('aria-pressed', String(active));
    });
  }
  $$('[data-power]').forEach((item) => item.addEventListener('click', () => selectPower(Number(item.dataset.power))));
  selectPower(0);

  const theme = $('#theme');
  const themes = ['miles','classic','noir','glitch'];
  function setTheme(value) {
    const next = themes.includes(value) ? value : 'miles';
    document.body.dataset.theme = next;
    theme.value = next;
    store('cv-theme', next);
  }
  setTheme(saved('cv-theme') || 'miles');
  theme.addEventListener('change', () => setTheme(theme.value));
  const motionToggle = $('#motion-toggle');
  function setMotion(enabled) {
    document.body.classList.toggle('motion-off', !enabled);
    motionToggle.setAttribute('aria-pressed', String(enabled));
    motionToggle.textContent = enabled ? 'Motion: on' : 'Motion: off';
    store('cv-motion', enabled ? 'on' : 'off');
  }
  setMotion(saved('cv-motion') !== 'off');
  motionToggle.addEventListener('click', () => setMotion(document.body.classList.contains('motion-off')));
  const menu = $('#menu');
  const nav = $('#site-nav');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  $$('nav a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  });

  let current = 'home';
  let guideOpen = saved('cv-guides') === 'shown' && !matchMedia('(max-width: 700px)').matches;
  function updateGuide() {
    const [host, guide] = dialogues[current] || dialogues.home;
    $('#host-message').textContent = host;
    $('#guide-message').textContent = guide;
    $('#guide-bubble').hidden = !guideOpen;
    $('#guide-toggle').setAttribute('aria-expanded', String(guideOpen));
    $('#guide-toggle').textContent = guideOpen ? 'Hide guides' : 'Show guides';
    $('#guide-dock').classList.toggle('collapsed', !guideOpen);
  }
  function showGuide(value) { guideOpen = value; store('cv-guides', value ? 'shown' : 'hidden'); updateGuide(); }
  $('#guide-toggle').addEventListener('click', () => showGuide(!guideOpen));
  $$('.guide-actors button').forEach((button) => button.addEventListener('click', () => showGuide(true)));
  updateGuide();

  if ('IntersectionObserver' in window) {
    const chapterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        current = entry.target.id;
        updateGuide();
        $$('nav a').forEach((link) => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
      });
    }, {rootMargin:'-18% 0px -58% 0px'});
    $$('main section[id]').forEach((section) => chapterObserver.observe(section));
    if (canMove()) {
      const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
      }), {threshold:.08});
      $$('.section').forEach((section) => { section.classList.add('reveal'); revealObserver.observe(section); });
    }
  }
  const progress = $('#reading-progress');
  let scrollPending = false;
  function updateProgress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,scrollY/max) : 0})`;
    scrollPending = false;
  }
  addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, {passive:true});
  updateProgress();
  document.body.classList.add('motion-ready');

  const hero = $('#home');
  hero.addEventListener('pointermove', (event) => {
    if (!canMove() || event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--x', ((event.clientX-rect.left-rect.width/2)*.016)+'px');
    hero.style.setProperty('--y', ((event.clientY-rect.top-rect.height/2)*.016)+'px');
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--x','0px'); hero.style.setProperty('--y','0px'); });
  $$('.project').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!canMove() || event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      card.style.transform = `perspective(800px) rotateX(${-(event.clientY-rect.top-rect.height/2)/32}deg) rotateY(${(event.clientX-rect.left-rect.width/2)/32}deg)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  let web = false;
  $('#web-toggle').addEventListener('click', () => {
    web = !web;
    document.body.classList.toggle('web-mode', web);
    $('#web-toggle').setAttribute('aria-pressed', String(web));
    $('#web-toggle').textContent = web ? 'Web mode: on' : 'Web mode: off';
  });
  document.addEventListener('click', (event) => {
    if (!web || !canMove() || event.target.closest('button,a,input,textarea,select,dialog,summary')) return;
    const x = event.clientX, y = event.clientY;
    const svg = $('#web-effect'), ns = 'http://www.w3.org/2000/svg';
    const path = document.createElementNS(ns, 'path');
    let d = `M${innerWidth-70} ${innerHeight-70}L${x} ${y}`;
    for (let index=0; index<9; index++) {
      const angle = index*Math.PI*2/9;
      d += `M${x} ${y}L${x+Math.cos(angle)*45} ${y+Math.sin(angle)*45}`;
    }
    path.setAttribute('d', d);
    svg.append(path);
    setTimeout(() => path.remove(), 900);
  });

  const role = $('#typed');
  const roles = ['Software Developer / AI & ML Researcher','AI Engineer / Full-Stack Builder','Exploring Nepali Speech AI'];
  let roleIndex = 0;
  if (canMove()) setInterval(() => {
    if (!canMove() || document.hidden) return;
    roleIndex = (roleIndex + 1) % roles.length;
    role.textContent = roles[roleIndex];
    role.animate([{opacity:.72,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}], {duration:320});
  }, 4200);

  const form = $('#contact-form');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = $('#form-status');
    const button = form.querySelector('button[type=submit]');
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = 'Sending signal…';
    try {
      const response = await fetch('/api/contact', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const body = await response.json();
      if (response.ok && body.sent) { status.textContent = 'Message sent successfully.'; form.reset(); return; }
      if (response.status !== 503) { status.textContent = body.error || 'Delivery failed. Please use the email link.'; return; }
    } catch { /* The email draft below works when the API is unavailable. */ }
    finally { button.disabled = false; }
    status.textContent = 'Direct delivery is not configured. ';
    const mail = 'mailto:sandeshbohara2513@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + data.name) + '&body=' + encodeURIComponent(data.message + '\n\nReply to: ' + data.email);
    const link = document.createElement('a');
    link.href = mail; link.textContent = 'Open an email draft ↗';
    status.append(link);
  });
})();
