document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');

  form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Clear all error messages, classes and icons first
  const formGroups = form.querySelectorAll('.form-group');
  formGroups.forEach(group => {
    const errorSpan = group.querySelector('.error');
    const errorIcon = group.querySelector('.error-icon');
    const input = group.querySelector('input');
    
    errorSpan.textContent = '';
    errorIcon.classList.remove('show');
    input.classList.remove('error-input');
  });
  
  // Get all input fields
  const inputs = form.querySelectorAll('input');
  let isValid = true;
  
  // Field name mapping for error messages
  const fieldNames = {
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email Address',
    password: 'Password'
  };
  
  // Email regex pattern for validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  inputs.forEach((input) => {
    const value = input.value.trim();
    const fieldName = fieldNames[input.name];
    const formGroup = input.parentElement;
    const errorSpan = formGroup.querySelector('.error');
    const errorIcon = formGroup.querySelector('.error-icon');
    
    // Check if field is empty
    if (value === '') {
      errorSpan.textContent = `${fieldName} cannot be empty`;
      input.classList.add('error-input');
      errorIcon.classList.add('show');
      isValid = false;
    }
    // Check email format specifically
    else if (input.type === 'email' && !emailRegex.test(value)) {
      errorSpan.textContent = 'Looks like this is not an email';
      input.classList.add('error-input');
      errorIcon.classList.add('show');
      isValid = false;
    }
  });
  
  // If form is valid, you can submit it
  if (isValid) {
    console.log('Form is valid! Ready to submit.');
    // Uncomment below to actually submit the form
    // form.submit();
  }
});
});
