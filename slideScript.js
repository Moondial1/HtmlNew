// Слайдер для идей развития сайта (зацикленный, стрелки по бокам)
(function() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlider);
  } else {
    initSlider();
  }

  function initSlider() {
    const track = document.getElementById('sliderTrack');
    if (!track) return;
    
    const originalCards = Array.from(document.querySelectorAll('.idea-card'));
    if (originalCards.length === 0) return;
    
    const dotsContainer = document.getElementById('dotsContainer');
    const prevBtn = document.getElementById('prevArrow');
    const nextBtn = document.getElementById('nextArrow');
    
    // Дублируем карточки для бесконечной прокрутки
    const cardsToClone = [...originalCards];
    cardsToClone.forEach(card => {
      const clone = card.cloneNode(true);
      track.appendChild(clone);
    });
    
    const originalCount = originalCards.length;
    let currentIndex = 0;
    let gap = 30;
    let slideWidth = 0;
    
    function updateDimensions() {
      const allCards = Array.from(track.children);
      if (allCards.length > 0) {
        const cardWidth = allCards[0].offsetWidth;
        slideWidth = cardWidth + gap;
      }
    }
    
    function updateSlider(animate = true) {
      if (slideWidth === 0) return;
      const newTransform = -currentIndex * slideWidth;
      track.style.transition = animate ? 'transform 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1)' : 'none';
      track.style.transform = `translateX(${newTransform}px)`;
      updateDots();
    }
    
    function nextSlide() {
      currentIndex++;
      updateSlider(true);
      
      setTimeout(() => {
        if (currentIndex >= originalCount) {
          track.style.transition = 'none';
          currentIndex = 0;
          track.style.transform = `translateX(0px)`;
          void track.offsetHeight;
          updateDots();
        }
      }, 500);
    }
    
    function prevSlide() {
      currentIndex--;
      updateSlider(true);
      
      setTimeout(() => {
        if (currentIndex < 0) {
          track.style.transition = 'none';
          currentIndex = originalCount - 1;
          const newTransform = -currentIndex * slideWidth;
          track.style.transform = `translateX(${newTransform}px)`;
          void track.offsetHeight;
          updateDots();
        }
      }, 500);
    }
    
    function updateDots() {
      const dots = document.querySelectorAll('.dot');
      let normalizedIndex = currentIndex % originalCount;
      if (normalizedIndex < 0) normalizedIndex += originalCount;
      
      dots.forEach((dot, idx) => {
        if (idx === normalizedIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
    
    function rebuildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (let i = 0; i < originalCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateSlider(true);
        });
        dotsContainer.appendChild(dot);
      }
    }
    
    function handleResize() {
      updateDimensions();
      currentIndex = 0;
      track.style.transition = 'none';
      track.style.transform = `translateX(0px)`;
      setTimeout(() => updateSlider(false), 50);
    }
    
    updateDimensions();
    rebuildDots();
    setTimeout(() => {
      updateDimensions();
      updateSlider(false);
    }, 100);
    
    window.addEventListener('resize', () => setTimeout(handleResize, 100));
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  }
})();