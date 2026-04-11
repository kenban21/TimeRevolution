// ── STARFIELD ──
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [], shooters = [], nebulae = [], W, H, t = 0;

function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

function initStars() {
  stars = Array.from({ length: 280 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.6 + 0.2,
    alpha: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.015 + 0.005,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    twinkleOffset: Math.random() * Math.PI * 2,
    color: ['#ffffff','#c8d8ff','#a0c4ff','#00d4ff','#b39dff'][Math.floor(Math.random()*5)],
  }));
  nebulae = Array.from({ length: 4 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 180 + 80,
    alpha: Math.random() * 0.04 + 0.01,
    color: Math.random() > 0.5 ? '37,99,235' : '124,58,237',
  }));
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  nebulae.forEach(n => {
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    g.addColorStop(0, `rgba(${n.color},${n.alpha})`);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI*2); ctx.fill();
  });
  stars.forEach(s => {
    const tw = Math.sin(t * s.twinkleSpeed + s.twinkleOffset) * 0.4 + 0.6;
    ctx.globalAlpha = s.alpha * tw;
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = s.r > 1.2 ? 6 : 0;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
    s.y -= s.speed;
    if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; }
  });
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  if (Math.random() < 0.004) shooters.push({
    x: Math.random()*W, y: Math.random()*H*0.5,
    len: Math.random()*120+60, speed: Math.random()*8+6,
    alpha: 1, angle: Math.PI/5,
  });
  shooters = shooters.filter(s => s.alpha > 0.02);
  shooters.forEach(s => {
    const dx = Math.cos(s.angle)*s.len, dy = Math.sin(s.angle)*s.len;
    const g = ctx.createLinearGradient(s.x, s.y, s.x-dx, s.y-dy);
    g.addColorStop(0, `rgba(0,212,255,${s.alpha})`); g.addColorStop(1,'transparent');
    ctx.strokeStyle = g; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(s.x,s.y); ctx.lineTo(s.x-dx,s.y-dy); ctx.stroke();
    s.x += Math.cos(s.angle)*s.speed; s.y += Math.sin(s.angle)*s.speed; s.alpha -= 0.018;
  });
  t++; requestAnimationFrame(draw);
}

resize(); initStars(); draw();
window.addEventListener('resize', () => { resize(); initStars(); });
// ── NAVBAR SCROLL ──
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 20
    ? 'rgba(2,8,24,0.97)'
    : 'linear-gradient(180deg, rgba(2,8,24,0.95) 0%, rgba(2,8,24,0) 100%)';
});

// ── MOUSE PARALLAX ──
const orb = document.querySelector('.hero-orb');
document.addEventListener('mousemove', e => {
  const dx = (e.clientX - window.innerWidth/2) / window.innerWidth;
  const dy = (e.clientY - window.innerHeight/2) / window.innerHeight;
  orb.style.transform = `translate(${dx*25}px, ${dy*25}px)`;
});

// ── SMOOTH SCROLL ──
function scrollToSection(id) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ── MODAL ──
const overlay = document.getElementById('modalOverlay');
document.getElementById('modalClose').addEventListener('click', () => overlay.classList.remove('active'));
overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('active'); });

// ── AUTH LOGIC ──
function spawnParticles(x, y) {
  const colors = ['#00d4ff', '#7c3aed', '#2563eb', '#ffffff'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'click-particle';
    const angle = (i / 12) * Math.PI * 2;
    const dist = Math.random() * 60 + 30;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `left:${x}px;top:${y}px;background:${color};box-shadow:0 0 6px ${color};--tx:${tx}px;--ty:${ty}px;`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}

document.addEventListener('click', e => spawnParticles(e.clientX, e.clientY));

// ── RIPPLE ON BUTTONS ──
document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ── SCROLL PARALLAX ──
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('.section').forEach((sec, i) => {
    const speed = 0.03 * (i % 2 === 0 ? 1 : -1);
    sec.style.backgroundPositionY = `${scrollY * speed}px`;
  });
});

// ── GLITCH ON LOGO HOVER ──
const logo = document.querySelector('.logo');
logo.addEventListener('mouseenter', () => logo.classList.add('glitch'));
logo.addEventListener('mouseleave', () => logo.classList.remove('glitch'));
function getUsers() {
  return JSON.parse(localStorage.getItem('tr_users') || '{}');
}

function saveUsers(users) {
  localStorage.setItem('tr_users', JSON.stringify(users));
}

function getCurrentUser() {
  return localStorage.getItem('tr_current');
}

function setCurrentUser(email) {
  localStorage.setItem('tr_current', email);
}

function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('formLogin').style.display = isLogin ? 'block' : 'none';
  document.getElementById('formRegister').style.display = isLogin ? 'none' : 'block';
  document.getElementById('tabLogin').classList.toggle('active', isLogin);
  document.getElementById('tabRegister').classList.toggle('active', !isLogin);
}

function loginSubmit(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll('input');
  const email = inputs[0].value.trim();
  const password = inputs[1].value;
  const users = getUsers();

  if (!users[email]) {
    showToast('Аккаунт не найден. Зарегистрируйтесь');
    return;
  }
  if (users[email].password !== password) {
    showToast('Неверный пароль');
    return;
  }

  setCurrentUser(email);
  overlay.classList.remove('active');
  updateNavBtn();
  showToast(`Добро пожаловать, ${users[email].name}`);
}

function registerSubmit(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll('input');
  const name = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const password = inputs[2].value;
  const confirm = inputs[3].value;
  const users = getUsers();

  if (users[email]) {
    showToast('Этот email уже зарегистрирован');
    return;
  }
  if (password !== confirm) {
    showToast('Пароли не совпадают');
    return;
  }
  if (password.length < 6) {
    showToast('Пароль минимум 6 символов');
    return;
  }

  users[email] = { name, password };
  saveUsers(users);
  setCurrentUser(email);
  overlay.classList.remove('active');
  updateNavBtn();
  showToast(`Аккаунт создан. Привет, ${name}`);
}

function updateNavBtn() {
  const btn = document.getElementById('loginBtn');
  const user = getCurrentUser();
  if (user) {
    const users = getUsers();
    btn.textContent = users[user]?.name || 'Профиль';
    btn.onclick = () => {
      if (confirm('Выйти из аккаунта?')) {
        localStorage.removeItem('tr_current');
        updateNavBtn();
        showToast('Вы вышли из аккаунта');
      }
    };
  } else {
    btn.textContent = 'Войти';
    btn.onclick = () => overlay.classList.add('active');
  }
}

updateNavBtn();

// ── CONTACT FORM ──
function submitForm(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Сообщение отправлено');
}

// ── TOAST ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .project-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});


// ── TYPING EFFECT ──
function startTyping(el, text, speed) {
  el.textContent = '';
  let i = 0;
  function type() {
    el.textContent = text.slice(0, i);
    if (i < text.length) { i++; setTimeout(type, speed || 40); }
  }
  type();
}

// hero-sub при загрузке
setTimeout(function() {
  const el = document.getElementById('heroSub');
  if (el) startTyping(el, 'Добро пожаловать в', 80);
}, 500);

// все data-type элементы при скролле
const typeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.getAttribute('data-type') || el.textContent;
      if (text) startTyping(el, text, 30);
      typeObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('[data-type]').forEach(el => {
  const text = el.getAttribute('data-type') || el.textContent;
  el.setAttribute('data-type', text);
  el.textContent = '';
  typeObserver.observe(el);
});

// авто-typing на все p, h2, h3 в секциях
document.querySelectorAll('.section p, .section h2, .section h3, .about-text p, .fact-body p, .fact-body h3, .project-info p, .project-info h3').forEach(el => {
  if (el.hasAttribute('data-type')) return;
  const text = el.textContent.trim();
  if (!text) return;
  el.setAttribute('data-type', text);
  el.textContent = '';
  typeObserver.observe(el);
});
