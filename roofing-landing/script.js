document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('quote-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach((el) => {
    const ok = el.value.trim() !== '' && el.checkValidity();
    el.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) return;

  // TODO: send the data to your backend or a form service, e.g.
  // fetch('/api/quote', { method: 'POST', body: new FormData(form) });
  success.style.display = 'block';
  form.reset();
});
