function initCardReveal() {
  const cards = document.querySelectorAll('.card');

  if (!('IntersectionObserver' in window)) {
    cards.forEach(card => card.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Stop watching once revealed
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }  
  );

  cards.forEach(card => observer.observe(card));
}




function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}


function showError(input, errorEl, message) {
  input.classList.add('invalid');
  errorEl.textContent = message;
}


function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
}



function validateForm(fields, errors) {
  let isValid = true;


  if (fields.nameInput.value.trim() === '') {
    showError(fields.nameInput, errors.nameError, 'Please enter your name.');
    isValid = false;
  } else {
    clearError(fields.nameInput, errors.nameError);
  }

  if (fields.emailInput.value.trim() === '') {
    showError(fields.emailInput, errors.emailError, 'Please enter your email address.');
    isValid = false;
  } else if (!isValidEmail(fields.emailInput.value)) {
    showError(fields.emailInput, errors.emailError, 'Please enter a valid email address.');
    isValid = false;
  } else {
    clearError(fields.emailInput, errors.emailError);
  }


  if (fields.messageInput.value.trim() === '') {
    showError(fields.messageInput, errors.messageError, 'Please write a message before sending.');
    isValid = false;
  } else if (fields.messageInput.value.trim().length < 10) {
    showError(fields.messageInput, errors.messageError, 'Message must be at least 10 characters.');
    isValid = false;
  } else {
    clearError(fields.messageInput, errors.messageError);
  }

  return isValid;
}


function initContactForm() {
  const form         = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('contact-name');
  const emailInput   = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const successMsg   = document.getElementById('successMsg');

  const fields = { nameInput, emailInput, messageInput };
  const errors = { nameError, emailError, messageError };


  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
      const errorEl = document.getElementById(input.id.replace('contact-', '') + 'Error');
      if (errorEl) clearError(input, errorEl);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();   

    successMsg.textContent = '';  

    const isValid = validateForm(fields, errors);

    if (isValid) {
      
      successMsg.textContent = '✅  Thank you! Your message has been sent successfully.';

      setTimeout(() => {
        form.reset();
        successMsg.textContent = '';
      }, 3000);
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initCardReveal();
  initContactForm();
});