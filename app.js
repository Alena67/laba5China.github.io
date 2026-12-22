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
}

function closeFullscreenImage() {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  fullscreenContainer.style.display = 'none';
}

// Когда пользователь прокручивает страницу вниз 20px от верха, показать кнопку
window.onscroll = function() {
  scrollFunction();
};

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