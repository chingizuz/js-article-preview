const share = document.querySelector('.share');

const button = share.querySelector('.button-share');
const panel = share.querySelector('.social-media');

button.addEventListener('click', () => {
  button.classList.toggle('social-active');
  panel.classList.toggle('social-active');
});
