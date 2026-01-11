const form = document.getElementById('contact-form');
const fields = Array.from(form.querySelectorAll('input, textarea, select'));

function showError(field) {
  const errorEl = field.parentElement.querySelector('.pesan-error');
  if (!errorEl) return;
  errorEl.style.display = 'block';
  field.classList.add('invalid');
}

function hideError(field) {
  const errorEl = field.parentElement.querySelector('.pesan-error');
  if (!errorEl) return;
  errorEl.style.display = 'none';
  field.classList.remove('invalid');
}

// live validation while typing or on blur
fields.forEach(field => {
  field.addEventListener('input', () => {
    if (field.validity.valid) hideError(field);
  });
  field.addEventListener('blur', () => {
    if (!field.validity.valid) showError(field);
    else hideError(field);
  });
});

form.addEventListener('submit', function(event) {
  event.preventDefault();
  let formIsValid = true;
  fields.forEach(field => {
    if (!field.validity.valid) {
      showError(field);
      formIsValid = false;
    } else {
      hideError(field);
    }
  });

  if (!formIsValid) return; // don't submit if invalid

  // contoh aksi setelah validasi berhasil
  alert('Terima kasih telah menghubungi kami!');
  form.reset();
  // hide any remaining messages
  fields.forEach(hideError);
});