(() => {
  const $ = selector => document.querySelector(selector);
  const slides = [...document.querySelectorAll('main section')];
  const contents = $('#index');
  const viewer = $('#viewer');
  const progress = $('#progress');
  const full = $('#fullscreen');
  const number = n => String(n).padStart(2, '0');
  let current = 0;

  slides.forEach((slide, i) => {
    const name = slide.dataset.label;
    const chapter = document.createElement('a');
    chapter.href = '#' + slide.id;
    chapter.innerHTML = '<span>' + number(i + 1) + '</span>' + name;
    chapter.addEventListener('click', () => contents.close());
    contents.querySelector('nav').append(chapter);

    const marker = document.createElement('a');
    marker.href = chapter.href;
    marker.title = name;
    marker.setAttribute('aria-label', name);
    progress.append(marker);
    slide.dataset.folio = 'Agripec Consultoria    /    ' + number(i + 1) + ' — ' + slides.length;

    const visit = slide.querySelector('.visit');
    if (visit) {
      visit.target = '_blank';
      visit.rel = 'noopener';
      visit.insertAdjacentHTML('beforeend', '<svg><use href="#open"/></svg>');
    }
    const preview = slide.querySelector('.preview');
    if (preview) {
      preview.insertAdjacentHTML('beforeend', '<span><svg><use href="#zoom"/></svg></span>');
      preview.addEventListener('click', () => {
        const image = preview.querySelector('img');
        viewer.querySelector('h3').textContent = name;
        viewer.querySelector('img').src = image.src;
        viewer.querySelector('img').alt = image.alt;
        viewer.showModal();
      });
    }
  });

  function show() {
    current = Math.max(0, slides.findIndex(s => s.id === location.hash.slice(1)));
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      progress.children[i].classList.toggle('seen', i <= current);
      for (const link of [progress.children[i], contents.querySelectorAll('a')[i]]) {
        if (i === current) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      }
    });
    document.body.classList.toggle('dark', slides[current].classList.contains('dark'));
    $('#counter').textContent = number(current + 1) + ' / ' + slides.length;
    $('#counter').setAttribute('aria-label', slides[current].dataset.label);
    $('#back').disabled = current === 0;
    const last = current === slides.length - 1;
    $('#forward').setAttribute('aria-label', last ? 'Voltar à capa' : 'Próximo slide');
    $('#forward').title = last ? 'Voltar à capa' : 'Próximo slide';
    $('#forward').classList.toggle('restart', last);
    document.title = slides[current].dataset.label + ' · Apresentação Agripec';
    window.scrollTo(0, 0);
  }

  function go(index) {
    if (slides[index]) location.hash = slides[index].id;
  }
  window.addEventListener('hashchange', show);
  $('#start').onclick = () => go(1);
  $('#back').onclick = () => go(current - 1);
  $('#forward').onclick = () => go((current + 1) % slides.length);
  $('#contents').onclick = () => contents.showModal();
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  });

  full.hidden = !document.fullscreenEnabled;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { full.hidden = true; }
  };
  document.addEventListener('fullscreenchange', () => {
    full.title = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
    full.setAttribute('aria-label', full.title);
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || $('dialog[open]')) return;
    if (e.key === ' ' && e.target.closest('button, a')) return;
    if (['ArrowRight','PageDown',' '].includes(e.key)) go(current + 1);
    else if (['ArrowLeft','PageUp'].includes(e.key)) go(current - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else return;
    e.preventDefault();
  });
  let start;
  $('main').addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive: true});
  $('main').addEventListener('touchend', e => {
    if (!start || e.touches.length || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(60, 1.5 * Math.abs(dy))) go(current + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive: true});
  show();
})();
