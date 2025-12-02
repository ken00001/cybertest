// Validation rules
export const validationRules = {
  required: (message = 'This field is required') => (value) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return message;
    }
    return null;
  },

  email: (message = 'Please enter a valid email address') => (value) => {
    if (!value) return null; // Let required handle empty values
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return message;
    }
    return null;
  },

  minLength: (min, message) => (value) => {
    if (!value) return null;
    if (value.length < min) {
      return message || `Must be at least ${min} characters`;
    }
    return null;
  },

  maxLength: (max, message) => (value) => {
    if (!value) return null;
    if (value.length > max) {
      return message || `Must be no more than ${max} characters`;
    }
    return null;
  },

  password: (message = 'Password must be at least 8 characters with uppercase, lowercase, and number') => (value) => {
    if (!value) return null;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(value)) {
      return message;
    }
    return null;
  },

  confirmPassword: (password, message = 'Passwords do not match') => (value) => {
    if (!value) return null;
    if (value !== password) {
      return message;
    }
    return null;
  },

  phone: (message = 'Please enter a valid phone number') => (value) => {
    if (!value) return null;
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
      return message;
    }
    return null;
  },

  url: (message = 'Please enter a valid URL') => (value) => {
    if (!value) return null;
    try {
      new URL(value);
      return null;
    } catch {
      return message;
    }
  },

  number: (message = 'Must be a valid number') => (value) => {
    if (!value) return null;
    if (isNaN(value) || isNaN(parseFloat(value))) {
      return message;
    }
    return null;
  },

  positive: (message = 'Must be a positive number') => (value) => {
    if (!value) return null;
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) {
      return message;
    }
    return null;
  },

  integer: (message = 'Must be a whole number') => (value) => {
    if (!value) return null;
    if (!Number.isInteger(parseFloat(value))) {
      return message;
    }
    return null;
  },

  otp: (length = 6, message = `Must be exactly ${length} digits`) => (value) => {
    if (!value) return null;
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length !== length) {
      return message;
    }
    return null;
  },
};

// Common validation schemas
export const validationSchemas = {
  login: {
    email: [validationRules.required(), validationRules.email()],
    password: [validationRules.required()],
  },

  loginStep1: {
    email: [validationRules.required(), validationRules.email()],
    password: [validationRules.required()],
  },

  loginStep2: {
    otp: [validationRules.required('Verification code is required'), validationRules.otp(6, 'Verification code must be 6 digits')],
  },

  user: {
    name: [validationRules.required(), validationRules.minLength(2)],
    email: [validationRules.required(), validationRules.email()],
    phone: [validationRules.phone()],
  },

  school: {
    name: [validationRules.required(), validationRules.minLength(2)],
    website: [validationRules.url()],
  },

  degree: {
    name: [validationRules.required(), validationRules.minLength(2)],
    description: [validationRules.maxLength(500)],
  },

  passwordChange: {
    currentPassword: [validationRules.required()],
    newPassword: [validationRules.required(), validationRules.password()],
    confirmPassword: [validationRules.required()],
  },

  resetPassword: {
    password: [validationRules.required('Password is required'), validationRules.password()],
    confirmPassword: [
      validationRules.required('Please confirm your password'),
      (value, formValues) => validationRules.confirmPassword(formValues?.password || '', 'Passwords do not match')(value),
    ],
  },
  school: {
    school_name: [validationRules.required('School name is required'), validationRules.minLength(2)],
  },
};
