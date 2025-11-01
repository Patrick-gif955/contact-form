'use strict';
const btn = document.getElementById('btn');
btn.addEventListener('click', function (e) {
  e.preventDefault();
  let isValid = true; // Start with true

  const firstname = document.getElementById('firstname');
  const lastname = document.getElementById('lastname');
  const email = document.getElementById('email');
  const radio = document.querySelectorAll('input[name="radio"]');
  const message = document.getElementById('msg');
  const checkbox = document.getElementById('chkbox');
  const popup = document.querySelector('.popup');

  // --- Firstname ---
  if (firstname.value.trim() === '') {
    firstname.nextElementSibling.textContent = 'This field is required';
    firstname.style.borderColor = 'hsl(0, 66%, 54%)';
    isValid = false;
  } else {
    firstname.nextElementSibling.textContent = '';
    firstname.style.borderColor = 'hsl(169, 82%, 27%)';
  }

  // --- Lastname ---
  if (lastname.value.trim() === '') {
    lastname.nextElementSibling.textContent = 'This field is required';
    lastname.style.borderColor = 'hsl(0, 66%, 54%)';
    isValid = false;
  } else {
    lastname.nextElementSibling.textContent = '';
    lastname.style.borderColor = 'hsl(169, 82%, 27%)';
  }

  // --- Email ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === '') {
    email.nextElementSibling.textContent = 'This field is required';
    email.style.borderColor = 'hsl(0, 66%, 54%)';
    isValid = false;
  } else if (!emailPattern.test(email.value)) {
    email.nextElementSibling.textContent = 'Please enter a valid email address';
    email.style.borderColor = 'hsl(0, 66%, 54%)';
    isValid = false;
  } else {
    email.nextElementSibling.textContent = '';
    email.style.borderColor = 'hsl(169, 82%, 27%)';
  }

  // --- Radio ---
  const selectedRadio = [...radio].some(r => r.checked);
  if (!selectedRadio) {
    document.querySelector('.query .error').textContent =
      'Please select a query type';
    isValid = false;
  } else {
    document.querySelector('.query .error').textContent = '';
  }

  // --- Message ---
  if (message.value.trim() === '') {
    message.nextElementSibling.textContent = 'This field is required';
    message.style.borderColor = 'hsl(0, 66%, 54%)';
    isValid = false;
  } else {
    message.nextElementSibling.textContent = '';
    message.style.borderColor = 'hsl(169, 82%, 27%)';
  }

  // --- Checkbox ---
  if (!checkbox.checked) {
    document.querySelector('.check-error').textContent =
      'To submit this form, please consent to being contacted';
    isValid = false;
  } else {
    document.querySelector('.check-error').textContent = '';
  }

  console.log('Final isValid:', isValid); // Add this to debug

  // Only clear and show popup if ALL validations passed
  if (isValid) {
    popup.classList.add('show');

    // Clear form inputs
    firstname.value = '';
    lastname.value = '';
    email.value = '';
    message.value = '';
    checkbox.checked = false;
    radio.forEach(r => (r.checked = false));

    setTimeout(() => {
      popup.classList.remove('show');
    }, 3000);
  }
});
