export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Checks whether a given string is a valid email format.
 * Validates presence of @, domain with TLD, no consecutive dots, and valid characters.
 */
export function isValidEmail(email: string): boolean {
  // Must have exactly one @
  const parts = email.split('@');
  if (parts.length !== 2) return false;

  const [local, domain] = parts;

  // Local part must not be empty
  if (local.length === 0) return false;

  // Domain must not be empty and must have at least one dot
  if (domain.length === 0) return false;
  if (!domain.includes('.')) return false;

  // No consecutive dots in either part
  if (local.includes('..') || domain.includes('..')) return false;

  // Domain must not start or end with a dot or hyphen
  if (domain.startsWith('.') || domain.endsWith('.')) return false;
  if (domain.startsWith('-') || domain.endsWith('-')) return false;

  // Local part must not start or end with a dot
  if (local.startsWith('.') || local.endsWith('.')) return false;

  // Basic character validation for local part (letters, digits, and common special chars)
  const localRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
  if (!localRegex.test(local)) return false;

  // Domain validation: labels separated by dots, each label alphanumeric or hyphen
  const domainLabels = domain.split('.');
  for (const label of domainLabels) {
    if (label.length === 0) return false;
    if (!/^[a-zA-Z0-9-]+$/.test(label)) return false;
    if (label.startsWith('-') || label.endsWith('-')) return false;
  }

  // TLD must be at least 2 characters
  const tld = domainLabels[domainLabels.length - 1];
  if (tld.length < 2) return false;

  return true;
}

/**
 * Validates contact form data. Returns an object with error messages for invalid fields.
 * Returns an empty object if all fields are valid.
 */
export function validateContactForm(data: ContactFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Message is required';
  }

  return errors;
}
