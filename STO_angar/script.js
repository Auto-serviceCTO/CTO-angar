document.addEventListener('DOMContentLoaded', () => {
  const phoneFull = '+380679897540';
  const phoneDigits = '380679897540';

  const btnTg = document.getElementById('btnTg');
  if (btnTg) {
    btnTg.href = 'https://t.me' + '/' + phoneFull;
  }

  const btnWa = document.getElementById('btnWa');
  if (btnWa) {
    btnWa.href = 'https://wa.me' + '/' + phoneDigits;
  }

  const btnMap = document.getElementById('btnMap');
  if (btnMap) {
    btnMap.href = 'https://maps.app.goo.gl/9k55a7hXPJiHkJTu8'}

  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card) => {
    card.addEventListener('click', () => {
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
