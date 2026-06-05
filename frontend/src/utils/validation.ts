export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

export function validateRequired(value) {
  return value.trim().length > 0;
}

export function validateMinLength(value, minLength) {
  return value.trim().length >= minLength;
}
