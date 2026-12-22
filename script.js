/* ============================================================
   ✏️  EDIT EVERYTHING HERE  ·  عدّلي كل المحتوى من هنا
   Keep the quotes "" and the commas. Don't put private info here.
   ============================================================ */
window.CONFIG = {
  recipientName: "",              // e.g. "سارة"  (empty = no name shown)
  password: "birthday",           // not real security, just part of the surprise
  birthdayDate: "",               // e.g. "٢٥ ديسمبر"  (empty = hidden)

  letterTitle: "عيد ميلاد سعيد يا أجمل فتاة ❤️",
  letterLines: [
    "كل عام وأنتِ بخير.",
    "كل عام وأنتِ مصدر سعادتي.",
    "كل عام وأنتِ أجمل حكاية."
  ],
  letterSignature: "بحبك دائماً.",

  // Replace with your own pictures, e.g. "assets/images/placeholder-photos/us.jpg"
  photos: [
    { src: "assets/images/placeholder-photos/photo-1.jpg", caption: "أول ذكرى حلوة" },
    { src: "assets/images/placeholder-photos/photo-2.jpg", caption: "ضحكتك المفضلة عندي" },
    { src: "assets/images/placeholder-photos/photo-3.jpg", caption: "ولسه الأجمل جاي" }
  ],

  // Your own song: put it in assets/audio and change the name here.
  music: "assets/audio/background-music.mp3",
  musicTitle: "لحن صغير لكِ",

  finalWish: "أتمنى أن تكوني دائماً سعيدة…",
  finalReason: "لأنك تستحقين كل الخير في هذا العالم.",
  finalButton: "مع حبي دائماً",
  finalNote: "وهفضل أحبك، النهارده وكل يوم ❤️"   // appears after the last button
};

(() => {
  const C = window.CONFIG, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const asset = n => (window.ASSETS && window.ASSETS[n]) || n;
  const rand = (a, b) => a + Math.random() * (b - a);
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent && parent.appendChild(e); return e; };

  /* ---- fill content from CONFIG ---- */
  $$('[data-img]').forEach(i => i.src = asset(`assets/images/${i.dataset.img}.webp`));
  const bind = { ...C, to: C.recipientName ? `إلى ${C.recipientName}` : '' };
  $$('[data-bind]').forEach(e => e.textContent = bind[e.dataset.bind] || '');
  C.letterLines.forEach(t => el('p', '', $('#lines')).textContent = t);
  $('#final').textContent = C.finalButton;

  const tilts = ['-4deg', '3deg', '-2deg', '4deg'];
  C.photos.forEach((p, i) => {
    const f = el('figure', 'polaroid', $('#gallery'));
    f.style.setProperty('--r', tilts[i % tilts.length]);
    f.insertAdjacentHTML('beforeend', '<svg class="rib" aria-hidden="true"><use href="#bow"/></svg>');
    const img = el('img', '', f);
    img.alt = p.caption || `صورة ${i + 1}`;
    img.onerror = () => { img.onerror = null; img.src = asset('assets/images/placeholder-photos/photo-1.jpg'); };
    img.src = asset(p.src);
    el('figcaption', '', f).textContent = p.caption;
    const m = el('img', 'mini', f); m.alt = ''; m.src = asset(`assets/images/rose-${['pink', 'bud', 'cream'][i % 3]}.webp`);
  });

  /* ---- decorations ---- */
  if (!reduced) for (let i = 0; i < 16; i++) {
    const p = el('img', 'petal', $('#petals')); p.alt = ''; p.src = asset('assets/images/petal.webp');
    p.style.cssText = `left:${rand(0, 100)}%;width:${rand(14, 34)}px;--dx:${rand(-120, 120)}px;animation-duration:${rand(9, 18)}s;animation-delay:${-rand(0, 18)}s`;
  }
  for (let i = 0; i < 34; i++) {
    const s = el('span', 'spark', $('#sparks')); s.textContent = ['✦', '♥', '★', '✧'][i % 4];
    s.style.cssText = `left:${rand(3, 93)}%;top:${rand(4, 92)}%;font-size:${rand(12, 28)}px;animation-delay:${-rand(0, 2)}s`;
  }
  for (let i = 0; i < 18; i++) {
    const h = el('span', 'heart', $('#hearts')); h.textContent = '♥';
    h.style.cssText = `left:${rand(2, 95)}%;font-size:${rand(12, 28)}px;animation-duration:${rand(7, 13)}s;animation-delay:${-rand(0, 13)}s`;
  }
  for (let i = 0; i < 12; i++) { const l = el('i', '', $('#lights')); l.style.cssText = `--y:${10 + Math.sin(i / 11 * Math.PI) * 26}px;animation-delay:${-i * .37}s`; }

  // candles + pearl trim
  const NS = 'http://www.w3.org/2000/svg';
  const shape = (parent, tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); $(parent).appendChild(e); return e; };
  [172, 196, 220, 244, 268].forEach((x, i) => {
    const y = i % 2 ? 92 : 102;
    shape('#candles', 'circle', { cx: x, cy: y - 12, r: 26, fill: 'url(#glow)', class: 'halo' });
    shape('#candles', 'rect', { x: x - 4, y, width: 8, height: 142 - y, rx: 3, fill: i % 2 ? '#fff6ec' : '#e58aa0', stroke: '#b98d3e' });
    shape('#candles', 'path', { d: `M${x} ${y - 24}c9 11 8 21 0 21s-9-10 0-21Z`, fill: '#ffd36b', class: 'flame', style: `animation-delay:${-i * .13}s` });
  });

  /* ---- candles: blow out, smoke rises and draws a heart ---- */
  const cake = $('.cake'), blow = $('#blow'), cvs = $('#smoke'), hint = $('#wish-hint');
  const hintText = hint.textContent;
  let raf = 0;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  (() => {
    const g = sprite.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,240,244,.9)'); r.addColorStop(.4, 'rgba(240,220,228,.35)'); r.addColorStop(1, 'rgba(235,215,225,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  })();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const clamp = x => Math.max(0, Math.min(1, x));

  function smokeHeart() {
    const box = $('#s6').getBoundingClientRect(), c = cake.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cvs.width = box.width * dpr; cvs.height = box.height * dpr;
    const g = cvs.getContext('2d'); g.scale(dpr, dpr);
    const k = c.width / 440;   // cake SVG units to pixels
    const wicks = [172, 196, 220, 244, 268].map((x, i) => ({ x: c.left - box.left + x * k, y: c.top - box.top + (i % 2 ? 70 : 80) * k }));
    const size = Math.min(box.width * .72, 300), s = size / 34;
    const cx = c.left - box.left + 220 * k;
    const top = Math.min(...wicks.map(w => w.y));
    const cy = Math.max(size * .55, top - size * .52);
    const N = 230;
    const parts = Array.from({ length: N }, (_, i) => {
      const t = i / N * Math.PI * 2, w = wicks[i % 5];
      return {
        w, delay: rand(0, .9), seed: rand(0, 6.3), r: rand(7, 13) * size / 300,
        hx: cx + 16 * Math.sin(t) ** 3 * s + rand(-3, 3),
        hy: cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s + rand(-3, 3)
      };
    });
    const dot = (x, y, r, a) => { if (a <= 0) return; g.globalAlpha = a; g.drawImage(sprite, x - r, y - r, r * 2, r * 2); };
    if (reduced) { parts.forEach(p => dot(p.hx, p.hy, p.r, .35)); return; }
    $('#s6').classList.add('wishing');
    let start;
    const frame = now => {
      start = start || now;
      const t = (now - start) / 1000;
      g.clearRect(0, 0, box.width, box.height);
      parts.forEach(p => {
        const age = t - p.delay;
        if (age < 0) return;
        const m = ease(clamp(age / 2.2)), fade = 1 - clamp((t - 6) / 2.2);
        const curl = (1 - m) * 18 * Math.sin(age * 4 + p.seed);
        const x = p.w.x + (p.hx - p.w.x) * m + curl + Math.sin(t * 1.6 + p.seed) * 2.5;
        const y = p.w.y + (p.hy - p.w.y) * m - Math.max(0, t - 5) * 12 + Math.cos(t * 1.3 + p.seed) * 2.5;
        dot(x, y, p.r * (.55 + .6 * m + clamp((t - 5) / 3)), Math.min(age * 2, .62) * fade);
      });
      if (t > 6.2) $('#s6').classList.remove('wishing');
      if (t < 8.3) raf = requestAnimationFrame(frame); else g.clearRect(0, 0, box.width, box.height);
    };
    raf = requestAnimationFrame(frame);
  }
  const relight = () => {
    cancelAnimationFrame(raf);
    $('#s6').classList.remove('wishing');
    cvs.getContext('2d').clearRect(0, 0, cvs.width, cvs.height);
    cake.classList.remove('out');
    blow.setAttribute('aria-label', 'اطفي الشمع');
    hint.textContent = hintText;
  };
  blow.addEventListener('click', () => {
    if (cake.classList.contains('out')) { relight(); return; }
    cake.classList.add('out');
    blow.setAttribute('aria-label', 'ولّعي الشمع تاني');
    hint.textContent = 'أمنيتك هتتحقق إن شاء الله ❤️';
    smokeHeart();
  });

  /* ---- navigation ---- */
  let current = $('#s1'), busy = false, timer;
  function go(id) {
    const next = document.getElementById(id);
    if (busy || next === current) return;
    busy = true; clearTimeout(timer);
    current.classList.remove('is-active');
    setTimeout(() => {
      current.hidden = true; next.hidden = false;
      scrollTo(0, 0);
      void next.offsetWidth;
      next.classList.add('is-active');
      current = next; busy = false;
      next.querySelector('h1,h2').focus({ preventScroll: true });
      if (id === 's3') { next.classList.add('run'); timer = setTimeout(() => go('s4'), reduced ? 2500 : 4200); }
    }, reduced ? 0 : 500);
  }
  $$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

  /* ---- 1: envelope (a real button, so Enter/Space work) ---- */
  const envelope = $('#envelope');
  envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    setTimeout(() => go('s2'), reduced ? 100 : 1600);
  });

  /* ---- 2: password ---- */
  const input = $('#pw'), error = $('#pw-error');
  const norm = s => String(s).trim().toLowerCase();
  $('#pw-form').addEventListener('submit', e => {
    e.preventDefault();
    if (norm(input.value) === norm(C.password)) { error.textContent = ''; input.blur(); go('s3'); return; }
    error.textContent = input.value.trim() ? 'أوه! كلمة السر مش صح، جرّبي تاني يا جميلة 🌸' : 'اكتبي كلمة السر الأول 🌸';
    input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
    input.select();
  });
  input.addEventListener('input', () => error.textContent = '');

  /* ---- 5: music (only ever starts from the play button) ---- */
  const play = $('#play'), status = $('#status');
  let playing = false, audio, ctx, master, loop, step = 0;
  // original 3/4 music-box melody (MIDI notes, 0 = rest)
  const melody = [76,79,84, 83,0,79, 81,77,81, 79,0,0, 77,81,86, 84,0,81, 79,76,74, 72,0,0];
  const bass = [48,43,41,48,50,45,43,48];
  const note = (m, when, len, vol) => {
    [[1, 1], [3, .18]].forEach(([mult, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 440 * 2 ** ((m - 69) / 12) * mult;
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vol * v, when + .01);
      g.gain.exponentialRampToValueAtTime(.0001, when + len);
      o.connect(g).connect(master); o.start(when); o.stop(when + len);
    });
  };
  const tick = () => {
    const t = ctx.currentTime + .05, m = melody[step % melody.length];
    if (m) note(m, t, 1.6, .16);
    if (step % 3 === 0) note(bass[(step / 3) % bass.length], t, 2.2, .11);
    step++;
  };
  const ui = on => {
    playing = on;
    $('.player').classList.toggle('playing', on);
    play.setAttribute('aria-pressed', on);
    play.setAttribute('aria-label', on ? 'إيقاف الموسيقى مؤقتاً' : 'تشغيل الموسيقى');
    status.textContent = on ? 'تعمل الآن ♪' : 'متوقفة';
  };
  const synth = async on => {
    if (on) {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.connect(ctx.destination); }
      await ctx.resume(); tick(); loop = setInterval(tick, 420);
    } else { clearInterval(loop); ctx && ctx.suspend(); }
  };
  play.addEventListener('click', async () => {
    const on = !playing;
    ui(on);
    try {
      if (C.music) {
        if (!audio) { audio = new Audio(asset(C.music)); audio.loop = true; }
        on ? await audio.play() : audio.pause();
      } else await synth(on);
    } catch (err) { ui(false); status.textContent = 'تعذّر تشغيل الصوت'; }
  });
  const stopMusic = () => { if (playing) play.click(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(); });

  /* ---- 6: finale ---- */
  $('#final').addEventListener('click', () => {
    $('#final-note').textContent = C.finalNote;
    if (reduced) return;
    for (let i = 0; i < 36; i++) {
      const h = el('span', 'heart', $('#hearts')); h.textContent = i % 3 ? '♥' : '✦';
      h.style.cssText = `left:${rand(2, 95)}%;font-size:${rand(16, 40)}px;animation-duration:${rand(2.5, 5)}s;animation-iteration-count:1;animation-fill-mode:both;animation-delay:${rand(0, .8)}s`;
      setTimeout(() => h.remove(), 6000);
    }
  });
  $('#replay').addEventListener('click', () => {
    stopMusic(); envelope.classList.remove('open'); input.value = ''; error.textContent = '';
    relight(); $('#s3').classList.remove('run'); $('#final-note').textContent = ''; go('s1');
  });
})();
