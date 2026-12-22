const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

// Устанавливаем обработчики событий для кнопок
prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

// Функция для показа предыдущего слайда
function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

// Функция для показа следующего слайда
function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

// Функция для обновления отображения слайдера
function updateSlider() {
  slides.forEach((slide, index) => {
    if (index === slideIndex) {
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });
}

// Инициализация слайдера
updateSlider();
setInterval(showNextSlide, 3000);


//открытие на полный экран
function openFullscreenImage(element) {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  const fullscreenImage = document.getElementById('fullscreen-image');

  fullscreenImage.src = element.src;
  fullscreenContainer.style.display = 'block';
  markPhotoOpened(element);
  updateRecommendations(element.closest('.column'));
}

function closeFullscreenImage() {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  fullscreenContainer.style.display = 'none';
}

window.closeFullscreenImage = closeFullscreenImage;

// Когда пользователь прокручивает страницу вниз 20px от верха, показать кнопку
window.onscroll = function() {
  scrollFunction();
  updateSiteProgress();
};

const allPhotoCount = document.querySelectorAll('.slider img, #section2 .pic').length;
const openedPhotos = new Set();
let maximumScrollPercent = 0;

function markPhotoOpened(element) {
  const photoKey = element.dataset.place || element.id || element.src;
  openedPhotos.add(photoKey);
  updateSiteProgress();
}

function getScrollPercent() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const currentScrollPercent = scrollHeight > 0
    ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100))
    : 100;

  maximumScrollPercent = Math.max(maximumScrollPercent, currentScrollPercent);
  return maximumScrollPercent;
}

function isFormCompleted() {
  const form = document.getElementById('siteForm');
  if (!form) {
    return false;
  }
  const name = form.elements.name;
  const phone = form.elements.phone;
  const captcha = form.elements.capcha;
  return Boolean(name && name.value.trim() && phone && phone.value.trim() && captcha && captcha.value.trim());
}

let formCompleted = false;
let completionMessageTimeout;

function updateSiteProgress() {
  const photosPercent = allPhotoCount ? (openedPhotos.size / allPhotoCount) * 100 : 100;
  const scrollPercent = getScrollPercent();
  formCompleted = isFormCompleted();

  const overall = Math.round(photosPercent * 0.5 + scrollPercent * 0.3 + (formCompleted ? 100 : 0) * 0.2);
  const overallRounded = Math.min(100, overall);
  const progressBar = document.getElementById('overallProgressBar');
  const progressTrack = progressBar.closest('.site-progress__track');

  document.getElementById('overallProgress').textContent = `${overallRounded}%`;
  progressBar.style.width = `${overallRounded}%`;
  progressTrack.setAttribute('aria-valuenow', overallRounded);
  document.getElementById('photosProgress').textContent = `${openedPhotos.size}/${allPhotoCount}`;
  document.getElementById('scrollProgress').textContent = `${scrollPercent}%`;
  document.getElementById('formProgress').textContent = formCompleted ? 'да' : 'нет';

  const completionMessage = document.getElementById('completionMessage');

  if (overallRounded === 100) {
    completionMessage.textContent = 'Сайт полностью изучен!';
    completionMessage.classList.add('visible');
    clearTimeout(completionMessageTimeout);
    completionMessageTimeout = setTimeout(function() {
      completionMessage.classList.remove('visible');
    }, 4000);
  } else {
    clearTimeout(completionMessageTimeout);
    completionMessage.classList.remove('visible');
  }
}

const viewedPlaces = new Set();

function updateRecommendations(card) {
  if (!card) {
    return;
  }

  viewedPlaces.add(card.dataset.place);
  if (viewedPlaces.size < 2) {
    return;
  }

  const currentCategories = (card.dataset.category || '').split(' ');
  const candidates = Array.from(document.querySelectorAll('#section2 .column'))
    .filter(function(item) {
      if (viewedPlaces.has(item.dataset.place)) {
        return false;
      }
      const categories = (item.dataset.category || '').split(' ');
      return categories.some(function(category) {
        return currentCategories.includes(category);
      });
    });

  const recommendation = candidates[0] || Array.from(document.querySelectorAll('#section2 .column'))
    .find(function(item) { return !viewedPlaces.has(item.dataset.place); });

  if (!recommendation) {
    document.getElementById('chinaRecommendation').textContent = 'Все места из галереи уже открыты.';
    return;
  }

  document.getElementById('chinaRecommendation').innerHTML =
    `Вам может понравиться: <a href="#${recommendation.id}">${recommendation.dataset.place}</a>`;
}

updateSiteProgress();

const siteForm = document.getElementById('siteForm');
siteForm.addEventListener('input', updateSiteProgress);
siteForm.addEventListener('submit', function(event) {
  event.preventDefault();
  updateSiteProgress();
});

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      document.getElementById('scrollToTopButton').style.display = 'block';
  } else {
      document.getElementById('scrollToTopButton').style.display = 'none';
  }
}

// Плавный скроллинг при клике на кнопку "Наверх"
document.getElementById('scrollToTopButton').addEventListener('click', function() {
  scrollToTop();
});

document.querySelectorAll('.column').forEach(function(card) {
  card.addEventListener('mouseenter', function() {
    card.classList.remove('float-left', 'float-right');
    card.classList.add(Math.random() < 0.5 ? 'float-left' : 'float-right');
  });

  card.addEventListener('mouseleave', function() {
    card.classList.remove('float-left', 'float-right');
  });
});

function scrollToTop() {
  const scrollStep = -window.scrollY / 15;
  const scrollInterval = setInterval(function() {
      if (window.scrollY !== 0) {
          window.scrollBy(0, scrollStep);
      } else {
          clearInterval(scrollInterval);
      }
  }, 15);
}

document.addEventListener('mousedown', function(event) {
  if (event.button !== 0) {
    return;
  }

  const interactiveSelector = [
    'a',
    'button',
    'input',
    'textarea',
    'select',
    'label',
    'summary',
    '[onclick]',
    '[role="button"]',
    '[contenteditable="true"]'
  ].join(',');

  if (event.target.closest(interactiveSelector)) {
    return;
  }

  const greeting = document.createElement('span');
  greeting.className = 'click-greeting';
  greeting.textContent = 'Алёна ТОП';
  greeting.style.left = `${event.clientX}px`;
  greeting.style.top = `${event.clientY}px`;

  document.body.appendChild(greeting);
  greeting.addEventListener('animationend', function() {
    greeting.remove();
  });
});

let lastCursorPlusTime = 0;
document.addEventListener('mousemove', function(event) {
  const now = Date.now();
  if (now - lastCursorPlusTime < 90) {
    return;
  }

  lastCursorPlusTime = now;
  if (Math.random() > 0.55) {
    return;
  }

  const plus = document.createElement('span');
  plus.className = 'cursor-plus';
  plus.textContent = '+';
  plus.style.left = `${event.clientX}px`;
  plus.style.top = `${event.clientY}px`;
  document.body.appendChild(plus);
  plus.addEventListener('animationend', function() {
    plus.remove();
  });
});