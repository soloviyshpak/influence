// Скрипт для анимации свитка при скролле
document.addEventListener('DOMContentLoaded', function () {
  const scrollWidget = document.querySelector('.scroll');
  const scrollText = document.querySelector('.scroll-text');
  let animationPlayed = false;

  // Функция для проверки, виден ли элемент на экране
  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= window.innerHeight * 0.8 &&
      rect.bottom >= window.innerHeight * 0.2
    );
  }

  // Функция разворачивания свитка
  function unrollScroll() {
    if (animationPlayed) return;

    scrollWidget.classList.add('scroll-unrolled');

    // Показываем текст с задержкой
    setTimeout(() => {
      scrollText.classList.add('text-visible');
    }, 800);

    animationPlayed = true;
  }

  // Проверка при скролле
  function checkScroll() {
    if (isElementInViewport(scrollWidget) && !animationPlayed) {
      unrollScroll();
    }
  }

  // Проверяем при загрузке страницы
  checkScroll();

  // Проверяем при скролле
  window.addEventListener('scroll', checkScroll);

  // Также проверяем при изменении размера окна
  window.addEventListener('resize', checkScroll);
});

// Аккордион
document.addEventListener('DOMContentLoaded', function () {
  const accordionItems = document.querySelectorAll('.direct__accordion-item');

  accordionItems.forEach((item) => {
    const title = item.querySelector('.direct__accordion-title');
    const content = item.querySelector('.direct__accordion-inner');

    title.addEventListener('click', function (e) {
      e.preventDefault();

      // Закрываем все открытые элементы
      accordionItems.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherTitle = otherItem.querySelector(
            '.direct__accordion-title'
          );
          const otherContent = otherItem.querySelector(
            '.direct__accordion-inner'
          );
          otherTitle.classList.remove('active');
          otherContent.classList.remove('active');
        }
      });

      // Открываем/закрываем текущий элемент
      const isActive = title.classList.contains('active');

      if (isActive) {
        title.classList.remove('active');
        content.classList.remove('active');
      } else {
        title.classList.add('active');
        content.classList.add('active');
      }
    });
  });
});
