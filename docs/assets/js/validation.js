/* =====================================================================
   UNIVERSITAS HANDAYANI MAKASSAR — validation.js
   Validasi formulir sisi klien (Vanilla JS) untuk halaman Kontak
   dan Pendaftaran. Tidak memerlukan backend — pengiriman disimulasikan
   agar formulir tetap bisa dicoba langsung dari file statis ini.
   ===================================================================== */
(function () {
  'use strict';

  var patterns = {
    name: /^[A-Za-zÀ-ÿ\s'.,-]{3,60}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    phone: /^(\+62|62|0)8[0-9]{8,12}$/
  };

  var messages = {
    valueMissing: 'Kolom ini wajib diisi.',
    name: 'Gunakan minimal 3 huruf, tanpa angka atau simbol aneh.',
    email: 'Format email tidak valid, contoh: nama@email.com',
    phone: 'Gunakan format nomor Indonesia, contoh: 08123456789',
    minlength: 'Isian terlalu pendek, mohon lengkapi.',
    select: 'Silakan pilih salah satu opsi.',
    checkbox: 'Anda harus menyetujui pernyataan ini untuk melanjutkan.'
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form[data-validate]').forEach(setupForm);
  });

  function setupForm(form) {
    var successBox = document.querySelector(form.getAttribute('data-success-target') || '');

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('is-invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = form.querySelectorAll('input, select, textarea');
      var valid = true;

      fields.forEach(function (input) {
        if (!validateField(input)) valid = false;
      });

      if (!valid) {
        var firstInvalid = form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea');
        if (firstInvalid) {
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      simulateSubmit(form, successBox);
    });
  }

  function validateField(input) {
    var field = input.closest('.field');
    if (!field) return true;
    var value = input.value.trim();
    var errorEl = field.querySelector('small.err');
    var isValid = true;
    var message = '';

    if (input.hasAttribute('required')) {
      if (input.type === 'checkbox' && !input.checked) {
        isValid = false; message = messages.checkbox;
      } else if (input.tagName === 'SELECT' && (!value || value === '')) {
        isValid = false; message = messages.select;
      } else if (value === '' && input.type !== 'checkbox') {
        isValid = false; message = messages.valueMissing;
      }
    }

    if (isValid && value !== '') {
      var type = input.getAttribute('data-validate-as');
      if (type && patterns[type] && !patterns[type].test(value)) {
        isValid = false; message = messages[type] || 'Format tidak sesuai.';
      }
      var minLength = input.getAttribute('minlength');
      if (isValid && minLength && value.length < Number(minLength)) {
        isValid = false; message = messages.minlength;
      }
    }

    field.classList.toggle('is-invalid', !isValid);
    field.classList.toggle('is-valid', isValid && value !== '');
    if (errorEl && message) errorEl.textContent = message;
    return isValid;
  }

  function simulateSubmit(form, successBox) {
    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.setAttribute('disabled', 'true');
      submitBtn.textContent = 'Mengirim...';
    }

    setTimeout(function () {
      if (submitBtn) {
        submitBtn.removeAttribute('disabled');
        submitBtn.textContent = originalText;
      }
      form.reset();
      form.querySelectorAll('.field').forEach(function (f) {
        f.classList.remove('is-valid', 'is-invalid');
      });

      if (successBox) {
        form.style.display = 'none';
        successBox.classList.add('is-open');
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        alert('Terima kasih! Formulir Anda berhasil dikirim.');
      }
    }, 900);
  }
})();
