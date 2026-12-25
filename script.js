const glow = document.getElementById('glow');
  const hero = document.getElementById('hero');
  let mx = 50, my = 50, tx = 50, ty = 50;
  hero.addEventListener('mousemove', (e)=>{
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width) * 100;
    ty = ((e.clientY - r.top) / r.height) * 100;
  });
  function loop(){
    mx += (tx-mx)*0.12;
    my += (ty-my)*0.12;
    glow.style.setProperty('--mx', mx+'%');
    glow.style.setProperty('--my', my+'%');
    requestAnimationFrame(loop);
  }
  loop();

  const imageModal = document.getElementById('image-modal');
  const modalImage = document.getElementById('image-modal-image');
  const closeModalButton = imageModal.querySelector('.image-modal__close');
  let lastPreviewTrigger;

  function openImagePreview(card){
    lastPreviewTrigger = card;
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.imageAlt;
    imageModal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeModalButton.focus();
  }

  function closeImagePreview(){
    imageModal.hidden = true;
    modalImage.src = '';
    document.body.style.overflow = '';
    lastPreviewTrigger?.focus();
  }

  document.querySelectorAll('.proj-card--preview').forEach((card)=>{
    card.addEventListener('click', ()=>openImagePreview(card));
    card.addEventListener('keydown', (event)=>{
      if(event.key === 'Enter' || event.key === ' '){
        event.preventDefault();
        openImagePreview(card);
      }
    });
  });

  closeModalButton.addEventListener('click', closeImagePreview);
  imageModal.addEventListener('click', (event)=>{
    if(event.target === imageModal) closeImagePreview();
  });
  document.addEventListener('keydown', (event)=>{
    if(event.key === 'Escape' && !imageModal.hidden) closeImagePreview();
  });

  async function copyText(text){
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(text);
      return;
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    const copied = document.execCommand('copy');
    textArea.remove();
    if(!copied) throw new Error('Copy failed');
  }

  document.querySelectorAll('.proj-card').forEach((card)=>{
    card.addEventListener('click', ()=>{
      const externalUrl = card.dataset.externalUrl;
      if(externalUrl){
        window.open(externalUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if(card.classList.contains('proj-card--preview')){
        openImagePreview(card);
      }
    });

    card.addEventListener('keydown', (event)=>{
      if(event.key === 'Enter' || event.key === ' '){
        event.preventDefault();
        card.click();
      }
    });
  });

  closeModalButton.addEventListener('click', closeImagePreview);
  imageModal.addEventListener('click', (event)=>{
    if(event.target === imageModal) closeImagePreview();
  });
  document.addEventListener('keydown', (event)=>{
    if(event.key === 'Escape' && !imageModal.hidden) closeImagePreview();
  });

  const projects = [
    { title:'CloudRP', type:'strony', image:'assets/cloudrp.jpg' },
    { title:'SynekFPS', type:'strony', image:'assets/synekfps.png', url:'https://synekfps.vercel.app' },
    { title:'Apple iPad (Figma)', type:'grafiki', image:'assets/apple ipad.png' },
    { title:'Miniaturka Grafa', titleEn:'Graf thumbnail', type:'grafiki', image:'assets/miniaturka graf.png' },
    { title:'DogPhoto', type: 'grafiki', image:'assets/dogphoto.png' },
    { title:'Miniaturka o Lamine Yamal', titleEn:'Lamine Yamal thumbnail', type:'grafiki', image:'assets/miniaturka-yamal.png' },
    { title:'Miniaturka - skrót meczu TVP Sport', titleEn:'Thumbnail - TVP Sport match highlights', type: 'grafiki', image:'assets/miniaturka-tvp-sport.png' },
    
  ];

  let lang = 'pl'; // domyślnie polski

  const PAGE_SIZE = 6; // ile kafelków widać naraz
  const grid = document.getElementById('g-grid');
  const moreButton = document.getElementById('g-more');
  const filterButtons = document.querySelectorAll('.g-filters button');
  let filter = 'all';
  let visible = PAGE_SIZE;

  function createTile(project){
    const tile = document.createElement(project.url ? 'a' : 'button');
    tile.className = 'g-tile';
    if(project.url){
      tile.href = project.url;
      tile.target = '_blank';
      tile.rel = 'noopener noreferrer';
    } else {
      tile.type = 'button';
      tile.dataset.image = project.image;
      tile.dataset.imageAlt = project.title;
      tile.addEventListener('click', ()=>openImagePreview(tile));
    }
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = '';
    img.loading = 'lazy';
    const name = document.createElement('span');
    const title = lang === 'en' ? (project.titleEn || project.title) : project.title;
    const hint = lang === 'en' ? ' (visit website)' : ' (otwórz stronę)';
    name.textContent = project.url ? title + hint : title;
    if(!project.url) tile.dataset.imageAlt = title;
    tile.append(img, name);
    return tile;
  }

  function renderGallery(){
    const list = projects.filter((p)=>filter === 'all' || p.type === filter);
    grid.replaceChildren(...list.slice(0, visible).map(createTile));
    moreButton.hidden = visible >= list.length;
  }

  filterButtons.forEach((button)=>{
    button.addEventListener('click', ()=>{
      filter = button.dataset.filter;
      visible = PAGE_SIZE;
      filterButtons.forEach((b)=>b.setAttribute('aria-pressed', String(b === button)));
      renderGallery();
    });
  });

  moreButton.addEventListener('click', ()=>{
    const firstNew = visible;
    visible += PAGE_SIZE;
    renderGallery();
    grid.children[firstNew]?.focus();
  });

  renderGallery();

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  function setMenu(open){
    navMenu.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }

  navToggle.addEventListener('click', ()=>setMenu(!navMenu.classList.contains('is-open')));
  navMenu.addEventListener('click', (event)=>{
    if(event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (event)=>{
    if(!event.target.closest('nav')) setMenu(false);
  });
  document.addEventListener('keydown', (event)=>{
    if(event.key === 'Escape') setMenu(false);
  });


  // ===== Wybór języka =====
  // Polski tekst jest w HTML, angielski w atrybutach data-en.
  const langButtons = document.querySelectorAll('.lang-switch button');
  const titles = { pl: document.title, en: 'Kuuba - Developer, Web Creator and Graphic Designer' };

  function setLanguage(next){
    lang = next;
    document.documentElement.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('*').forEach((el)=>{
      if(el.dataset.en !== undefined){
        el.dataset.pl ??= el.textContent;
        el.textContent = lang === 'en' ? el.dataset.en : el.dataset.pl;
      }
      ['aria-label','alt','title','data-image-alt'].forEach((attr)=>{
        const english = el.getAttribute('data-en-' + attr);
        if(english === null) return;
        if(!el.hasAttribute('data-pl-' + attr)) el.setAttribute('data-pl-' + attr, el.getAttribute(attr));
        el.setAttribute(attr, lang === 'en' ? english : el.getAttribute('data-pl-' + attr));
      });
    });
    langButtons.forEach((b)=>b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    renderGallery();
    try{ localStorage.setItem('lang', lang); }catch(e){}
  }

  langButtons.forEach((b)=>b.addEventListener('click', ()=>setLanguage(b.dataset.lang)));

  let savedLang;
  try{ savedLang = localStorage.getItem('lang'); }catch(e){}
  if(savedLang === 'en') setLanguage('en');