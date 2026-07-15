function validateRegistrationInput(input) {
  const errors = [];

  if (!input) {
    return ['Input is required'];
  }

  if (typeof input.username !== 'string' || !/^[a-zA-Z0-9_]{3,20}$/.test(input.username)) {
    errors.push('Username must be 3-20 characters and contain only letters, numbers, and underscores.');
  }

  if (typeof input.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.push('Email format is invalid.');
  }

  if (typeof input.password !== 'string' || input.password.length < 12) {
    errors.push('Password must be at least 12 characters long.');
  }

  return errors;
}

module.exports = { validateRegistrationInput };
