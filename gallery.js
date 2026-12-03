const photos = [
  { src: 'photo1.jpg', caption: 'Самый тёплый момент 💖' },
  { src: 'photo2.jpg', caption: 'С вами каждый день особенный ✨' },
  { src: 'photo3.jpg', caption: 'Моя любимая улыбка 🌸' },
  { src: 'photo4.jpg', caption: 'И это только начало нашей истории 🥰' }
];

const sliderImg     = document.getElementById('sliderImg');
const sliderCaption = document.getElementById('sliderCaption');
const prevBtn       = document.getElementById('prevBtn');
const nextBtn       = document.getElementById('nextBtn');
const photoStage    = document.getElementById('photoStage');
const sliderDots    = document.getElementById('sliderDots');

let currentIndex = 0;

function renderDots() {
  if (!sliderDots) return;
  sliderDots.innerHTML = '';
  photos.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot' + (idx === currentIndex ? ' active' : '');
    dot.setAttribute('aria-label', `Фото ${idx + 1}`);
    dot.addEventListener('click', () => showPhoto(idx));
    sliderDots.appendChild(dot);
  });
}

function showPhoto(index) {
  currentIndex = (index + photos.length) % photos.length;
  if (sliderImg) {
    sliderImg.src = photos[currentIndex].src;
  }
  if (sliderCaption) {
    sliderCaption.textContent = photos[currentIndex].caption;
  }
  renderDots();
}

if (prevBtn) {
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showPhoto(currentIndex - 1);
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showPhoto(currentIndex + 1);
  });
}

if (photoStage) {
  photoStage.addEventListener('click', () => {
    showPhoto(currentIndex + 1);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
});

showPhoto(0);
