// ===== Mobile nav toggle =====
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  initHeroNetwork();
  initAudioPlayers();
  initPubFilter();
});

// ===== Animated network graph behind hero =====
function initHeroNetwork() {
  const container = document.querySelector('.hero-network');
  if (!container) return;

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 1200 600");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  const W = 1200, H = 600;
  const count = window.innerWidth < 700 ? 14 : 22;
  const nodes = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: 3 + Math.random() * 4,
      sage: Math.random() > 0.65
    });
  }

  const edgeEls = [];
  const edgeGroup = document.createElementNS(NS, "g");
  svg.appendChild(edgeGroup);

  const nodeEls = nodes.map(n => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("class", "node" + (n.sage ? " sage" : ""));
    c.setAttribute("r", n.r);
    svg.appendChild(c);
    return c;
  });

  container.appendChild(svg);

  const maxDist = 180;

  function tick() {
    // update positions
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    // clear edges
    edgeGroup.innerHTML = "";
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const line = document.createElementNS(NS, "line");
          line.setAttribute("class", "edge");
          line.setAttribute("x1", nodes[i].x);
          line.setAttribute("y1", nodes[i].y);
          line.setAttribute("x2", nodes[j].x);
          line.setAttribute("y2", nodes[j].y);
          line.setAttribute("opacity", (1 - dist / maxDist) * 0.25);
          edgeGroup.appendChild(line);
        }
      }
    }

    nodeEls.forEach((el, i) => {
      el.setAttribute("cx", nodes[i].x);
      el.setAttribute("cy", nodes[i].y);
    });

    if (!prefersReducedMotion()) {
      requestAnimationFrame(tick);
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  if (!prefersReducedMotion()) {
    tick();
  } else {
    // draw a single static frame
    nodeEls.forEach((el, i) => {
      el.setAttribute("cx", nodes[i].x);
      el.setAttribute("cy", nodes[i].y);
    });
  }
}

// ===== Small static node icon generator for research cards =====
function nodeIconSVG(seed = 0) {
  return `<svg viewBox="0 0 56 56" class="research-node" aria-hidden="true">
    <line class="edge" x1="14" y1="14" x2="40" y2="20" stroke="#1C2541" stroke-width="1" opacity="0.25"/>
    <line class="edge" x1="40" y1="20" x2="28" y2="42" stroke="#1C2541" stroke-width="1" opacity="0.25"/>
    <line class="edge" x1="14" y1="14" x2="28" y2="42" stroke="#1C2541" stroke-width="1" opacity="0.25"/>
    <circle cx="14" cy="14" r="5" fill="${seed % 2 === 0 ? '#C4633A' : '#7C9A82'}"/>
    <circle cx="40" cy="20" r="4" fill="#7C9A82"/>
    <circle cx="28" cy="42" r="6" fill="${seed % 2 === 0 ? '#7C9A82' : '#C4633A'}"/>
  </svg>`;
}

// ===== Audio player (placeholder-aware) =====
function initAudioPlayers() {
  document.querySelectorAll('.audio-player[data-src]').forEach(player => {
    const src = player.getAttribute('data-src');
    const btn = player.querySelector('.audio-play-btn');
    const fill = player.querySelector('.audio-track-fill');
    const timeEl = player.querySelector('.audio-time');
    const track = player.querySelector('.audio-track');

    if (!src || src === 'placeholder') {
      player.classList.add('audio-coming-soon');
      if (timeEl) timeEl.textContent = 'Episode coming soon';
      if (btn) btn.setAttribute('disabled', 'true');
      return;
    }

    const audio = new Audio(src);
    let playing = false;

    btn.addEventListener('click', () => {
      if (playing) {
        audio.pause();
      } else {
        audio.play();
      }
      playing = !playing;
      btn.innerHTML = playing
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    });

    audio.addEventListener('timeupdate', () => {
      const pct = (audio.currentTime / audio.duration) * 100 || 0;
      fill.style.width = pct + '%';
      const mins = Math.floor(audio.currentTime / 60);
      const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
      const dmins = Math.floor((audio.duration || 0) / 60);
      const dsecs = Math.floor((audio.duration || 0) % 60).toString().padStart(2, '0');
      timeEl.textContent = `${mins}:${secs} / ${dmins || 0}:${dsecs}`;
    });

    audio.addEventListener('ended', () => {
      playing = false;
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    });

    track.addEventListener('click', (e) => {
      const rect = track.getBoundingClientRect();
      const pct = (e.clientX - rect.left) / rect.width;
      audio.currentTime = pct * (audio.duration || 0);
    });
  });
}

// ===== Publications filter =====
function initPubFilter() {
  const filterBar = document.querySelector('.pub-filter');
  if (!filterBar) return;
  const buttons = filterBar.querySelectorAll('button');
  const items = document.querySelectorAll('.pub-item');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      items.forEach(item => {
        const type = item.getAttribute('data-type');
        item.style.display = (filter === 'all' || filter === type) ? 'grid' : 'none';
      });
    });
  });
}
