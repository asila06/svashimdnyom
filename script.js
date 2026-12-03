window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.remove('blur-in-start');

  document.querySelectorAll('a[href]').forEach(link => {
    const url = link.getAttribute('href');
    if (url && !url.startsWith('#') && !url.startsWith('http')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.add('blur-out');
        setTimeout(() => {
          window.location.href = url;
        }, 550);
      });
    }
  });
});

const floatingBg = document.getElementById('floating-bg');
if (floatingBg) {
  const symbols = ['💖', '✨', '💕', '🌸', '🩷', '⭐'];
  setInterval(() => {
    const el = document.createElement('span');
    el.className = 'floaty';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (6 + Math.random() * 6) + 's';
    el.style.fontSize = (16 + Math.random() * 14) + 'px';
    floatingBg.appendChild(el);

    setTimeout(() => el.remove(), 12000);
  }, 650);
}

const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let noteInterval = null;

if (musicBtn && bgMusic) {
  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicBtn.classList.add('playing');
      noteInterval = setInterval(() => {
        const note = document.createElement('span');
        note.className = 'music-note';
        note.textContent = ['🎵', '🎶', '✨'][Math.floor(Math.random() * 3)];
        note.style.setProperty('--drift', (Math.random() * 40 - 20) + 'px');
        musicBtn.appendChild(note);
        setTimeout(() => note.remove(), 1400);
      }, 600);
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
      clearInterval(noteInterval);
    }
  });
}

const noteBtn = document.getElementById('noteBtn');
const noteOverlay = document.getElementById('noteOverlay');
const noteClose = document.getElementById('noteClose');
const noteTextarea = document.getElementById('noteTextarea');
const noteSaved = document.getElementById('noteSaved');

if (noteBtn && noteOverlay) {
  noteBtn.addEventListener('click', () => noteOverlay.classList.add('open'));
  noteClose.addEventListener('click', () => noteOverlay.classList.remove('open'));
  noteOverlay.addEventListener('click', (e) => {
    if (e.target === noteOverlay) noteOverlay.classList.remove('open');
  });

  if (noteTextarea) {
    noteTextarea.value = localStorage.getItem('birthday_secret_note') || '';
    let saveTimer;
    noteTextarea.addEventListener('input', () => {
      localStorage.setItem('birthday_secret_note', noteTextarea.value);
      noteSaved.classList.add('show');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => noteSaved.classList.remove('show'), 1500);
    });
  }
}

const letterTextEl = document.getElementById('letter-text');
if (letterTextEl) {
  const message = `С днём рождения! 💖\n\nСегодня Ваш день, и я хочу ещё раз сказать, насколько Вы прекрасный и светлый человек. Спасибо Вам за Вашу нежность, за Вашу улыбку и за то тепло, которое Вы дарите.\n\nЯ от всей души желаю Вам, чтобы Ваша улыбка никогда не гасла, чтобы все Ваши мечты сбывались легко и красиво, а глаза всегда светились от счастья. Пусть этот год принесёт Вам только самые яркие эмоции, вдохновение и радость.\n\nПусть рядом всегда будут те, кто ценит и бережёт Вас. С днём рождения! ✨🎂`;
  
  let i = 0;
  letterTextEl.innerHTML = '<span class="cursor">|</span>';

  function typeWriter() {
    if (i < message.length) {
      letterTextEl.innerHTML = message.slice(0, i + 1).replace(/\n/g, '<br>') + '<span class="cursor">|</span>';
      i++;
      setTimeout(typeWriter, 40);
    }
  }
  setTimeout(typeWriter, 700);
}

const canvas = document.getElementById('confetti-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ff9fc7', '#a8d8ff', '#c7a9ff', '#ffd6e8', '#fff3b0'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: 8 + Math.random() * 6,
    h: 12 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 2 + Math.random() * 3,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 6
  }));

  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();

      p.y += p.speed;
      p.angle += p.spin;
      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(drawConfetti);
  }
  drawConfetti();
}
/* === 4. Сердечки при каждом касании/клике по экрану === */
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a, input, textarea')) return;
  const hearts = ['💖', '💕', '✨', '🌸', '❤️'];
  for (let i = 0; i < 4; i++) {
    const spark = document.createElement('span');
    spark.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    spark.style.position = 'fixed';
    spark.style.left = `${e.clientX}px`;
    spark.style.top = `${e.clientY}px`;
    spark.style.pointerEvents = 'none';
    spark.style.zIndex = '9999';
    spark.style.fontSize = `${14 + Math.random() * 10}px`;
    spark.style.transition = 'transform 0.9s ease-out, opacity 0.9s ease-out';
    document.body.appendChild(spark);

    const dx = (Math.random() - 0.5) * 90;
    const dy = -40 - Math.random() * 60;
    requestAnimationFrame(() => {
      spark.style.transform = `translate(${dx}px, ${dy}px) scale(1.2)`;
      spark.style.opacity = '0';
    });
    setTimeout(() => spark.remove(), 950);
  }
});
