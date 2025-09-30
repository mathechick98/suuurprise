(() => {
  'use strict';

  // ===== Config (photos folder is inside /retro/) =====
  const PHOTO_DIR  = 'photos/';           // <— NO "../"
  const PHOTO_LIST = ['pic1.jpg', 'pic2.jpg', 'pic3.jpg', 'pic4.jpg', 'pic5.jpg', 'pic6.jpg',
  'pic7.jpg', 'pic8.jpg', 'pic9.jpg', 'pic10.jpg', 'pic11.jpg', 'pic12.jpg',
  'pic13.jpg', 'pic14.jpg', 'pic15.jpg', 'pic16.jpg', 'pic17.jpg', 'pic18.jpg', 'pic19.jpg']; // add more filenames here
  const IDLE_MS    = 20000;               // 1 minute => screensaver

  // ===== DOM =====
  const $ = (id) => document.getElementById(id);
  const photosIcon   = $('icon-photos');
  const photosWindow = $('photos-window');
  const photoGrid    = $('photo-grid');
  const viewer       = $('viewer');
  const viewerImg    = $('viewer-img');
  const screensaver  = $('screensaver');
  const dvd          = $('dvd');
  const clock        = $('taskbar-clock');

  // ===== Clock =====
  function updateClock() {
    const d = new Date();
    clock.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  setInterval(updateClock, 10000);
  updateClock();

  // ===== Photos =====
  function buildPhotoGrid() {
    photoGrid.innerHTML = '';
    if (!PHOTO_LIST.length) {
      const note = document.createElement('div');
      note.textContent = 'Add images to /retro/photos and list them in retro.js';
      photoGrid.appendChild(note);
      return;
    }
    PHOTO_LIST.forEach((name) => {
      const src = PHOTO_DIR + name;
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Photo';
      img.loading = 'lazy';
      img.addEventListener('click', () => openViewer(src));
      img.addEventListener('error', () => { img.style.opacity = 0.3; img.title = `Missing: ${src}`; });
      photoGrid.appendChild(img);
    });
  }

  function openPhotos() {
    if (photosWindow.hidden) {
      buildPhotoGrid();
      photosWindow.hidden = false;
      Object.assign(photosWindow.style, { left: '120px', top: '120px', width: '560px', height: '380px' });
      photosWindow.focus();
    }
  }

  function openViewer(src) { viewerImg.src = src; viewer.hidden = false; }
  function closeViewer()   { viewer.hidden = true; viewerImg.src = ''; }

  // ===== Window drag + controls =====
  (function makeWindowDraggable(winEl) {
    const titlebar = winEl.querySelector('.titlebar');
    let dragging = false, offX = 0, offY = 0;

    titlebar.addEventListener('mousedown', (e) => {
      if (e.target.closest('.win-btn')) return;
      dragging = true;
      const rect = winEl.getBoundingClientRect();
      offX = e.clientX - rect.left;
      offY = e.clientY - rect.top;
      document.body.style.userSelect = 'none';
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const x = Math.max(0, Math.min(window.innerWidth  - 80, e.clientX - offX));
      const y = Math.max(0, Math.min(window.innerHeight - 80, e.clientY - offY));
      winEl.style.left = x + 'px';
      winEl.style.top  = y + 'px';
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.userSelect = '';
    });
  })(photosWindow);

  (function wireWindowButtons(winEl) {
    winEl.querySelector('[data-action="close"]').addEventListener('click', () => { winEl.hidden = true; });
    winEl.querySelector('[data-action="min"]').addEventListener('click',   () => { winEl.hidden = true; });
    winEl.querySelector('[data-action="max"]').addEventListener('click',   () => {
      if (!winEl.dataset.max) {
        winEl.dataset.prev = JSON.stringify({ left: winEl.style.left, top: winEl.style.top, width: winEl.style.width, height: winEl.style.height });
        Object.assign(winEl.style, { left: '0px', top: '0px', width: '100vw', height: 'calc(100vh - 34px)' });
        winEl.dataset.max = '1';
      } else {
        const p = JSON.parse(winEl.dataset.prev || '{}');
        winEl.style.left   = p.left   || '120px';
        winEl.style.top    = p.top    || '120px';
        winEl.style.width  = p.width  || '560px';
        winEl.style.height = p.height || '380px';
        delete winEl.dataset.max;
      }
    });
  })(photosWindow);

  // Open Photos (double-click like the 90s, or Enter)
  photosIcon.addEventListener('dblclick', openPhotos);
  photosIcon.addEventListener('keydown', (e) => { if (e.key === 'Enter') openPhotos(); });

  // Lightbox
  viewer.addEventListener('click', closeViewer);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !viewer.hidden) closeViewer(); });


// ===== MUSIC (Spotify) =====
(function () {
  const musicIcon   = document.getElementById('icon-music');
  const musicWindow = document.getElementById('music-window');

  function openMusic() {
    if (musicWindow.hidden) {
      musicWindow.hidden = false;
      Object.assign(musicWindow.style, { left: '220px', top: '140px', width: '560px', height: '380px' });
      musicWindow.focus();
    }
  }

  // simple drag like Photos
  (function makeDraggable(winEl) {
    const titlebar = winEl.querySelector('.titlebar');
    let dragging = false, offX = 0, offY = 0;
    titlebar.addEventListener('mousedown', (e) => {
      if (e.target.closest('.win-btn')) return;
      dragging = true;
      const r = winEl.getBoundingClientRect();
      offX = e.clientX - r.left; offY = e.clientY - r.top;
      document.body.style.userSelect = 'none';
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const x = Math.max(0, Math.min(window.innerWidth  - 80, e.clientX - offX));
      const y = Math.max(0, Math.min(window.innerHeight - 80, e.clientY - offY));
      winEl.style.left = x + 'px'; winEl.style.top = y + 'px';
    });
    window.addEventListener('mouseup', () => { dragging = false; document.body.style.userSelect = ''; });
  })(musicWindow);

  // window buttons
  (function wireButtons(winEl) {
    winEl.querySelector('[data-action="close"]').addEventListener('click', () => { winEl.hidden = true; });
    winEl.querySelector('[data-action="min"]').addEventListener('click',   () => { winEl.hidden = true; });
    winEl.querySelector('[data-action="max"]').addEventListener('click',   () => {
      if (!winEl.dataset.max) {
        winEl.dataset.prev = JSON.stringify({ left: winEl.style.left, top: winEl.style.top, width: winEl.style.width, height: winEl.style.height });
        Object.assign(winEl.style, { left: '0px', top: '0px', width: '100vw', height: 'calc(100vh - 34px)' });
        winEl.dataset.max = '1';
      } else {
        const p = JSON.parse(winEl.dataset.prev || '{}');
        winEl.style.left   = p.left   || '220px';
        winEl.style.top    = p.top    || '140px';
        winEl.style.width  = p.width  || '560px';
        winEl.style.height = p.height || '380px';
        delete winEl.dataset.max;
      }
    });
  })(musicWindow);

  // open on double-click / Enter
  musicIcon?.addEventListener('dblclick', openMusic);
  musicIcon?.addEventListener('keydown', (e) => { if (e.key === 'Enter') openMusic(); });
})();


  // ===== Screensaver (bouncing DVD) =====
let idleTimer = null;
let animReq   = null;

function resetIdleTimer() {
  if (idleTimer) clearTimeout(idleTimer);
  hideScreensaver();
  idleTimer = setTimeout(showScreensaver, IDLE_MS);
}

function showScreensaver() {
  screensaver.hidden = false;
  startLogoBounce();
}

function hideScreensaver() {
  screensaver.hidden = true;
  stopLogoBounce();
}

function startLogoBounce() {
  const logo = document.getElementById('screensaver-logo');

  // wait for image if not loaded yet
  if (!logo.complete) {
    logo.addEventListener('load', startLogoBounce, { once: true });
    return;
  }

  let x = 80, y = 80, vx = 2.2, vy = 1.8;

  const step = () => {
    // measure logo size (after CSS scaling)
    const { width: dw, height: dh } = logo.getBoundingClientRect();
    const w = screensaver.clientWidth;
    const h = screensaver.clientHeight;

    x += vx; y += vy;

    if (x <= 0)        { x = 0;     vx = -vx; }
    if (x + dw >= w)   { x = w - dw; vx = -vx; }
    if (y <= 0)        { y = 0;     vy = -vy; }
    if (y + dh >= h)   { y = h - dh; vy = -vy; }

    logo.style.transform = `translate(${x}px, ${y}px)`;
    animReq = requestAnimationFrame(step);
  };

  if (!animReq) animReq = requestAnimationFrame(step);
}

function stopLogoBounce() { if (animReq) cancelAnimationFrame(animReq); animReq = null; }

// exit + reset on any interaction
['mousemove','mousedown','keydown','touchstart','pointermove'].forEach(evt => {
  window.addEventListener(evt, () => {
    if (!screensaver.hidden) hideScreensaver();
    resetIdleTimer();
  }, { passive: true });
});

const logo = document.getElementById('screensaver-logo');
console.log('Expecting screensaver GIF at:', new URL(logo.getAttribute('src'), location.href).href);
logo.addEventListener('error', () => console.error('Screensaver GIF failed to load:', logo.src));

  // Start
  resetIdleTimer();
})();
