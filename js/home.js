
  const slides = document.querySelectorAll('.slides img');
  let current = 0;

  document.querySelector('.next').addEventListener('click', () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  });

  document.querySelector('.prev').addEventListener('click', () => {
    slides[current].classList.remove('active');
    current = (current - 1 + slides.length) % slides.length;
    slides[current].classList.add('active');
  });

    document.addEventListener('DOMContentLoaded', () => {
        const banner = document.getElementById('popupBanner');
        
        setTimeout(() => {
            banner.classList.remove('hidden');
            banner.classList.add('visible');
        }, 2000); // 2000 milliseconds = 2 seconds
    });

    function closeBanner() {
        const banner = document.getElementById('popupBanner');
        banner.style.display = 'none';
    }