import { describe, it, expect } from 'vitest';
import {
  validateContactForm,
  isValidEmail,
  ContactFormData,
} from './validation';

describe('isValidEmail', () => {
  it('returns true for valid emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('test.user@domain.org')).toBe(true);
    expect(isValidEmail('name+tag@sub.domain.co')).toBe(true);
  });

  it('returns false for emails without @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  it('returns false for emails without domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('returns false for emails without TLD', () => {
    expect(isValidEmail('user@domain')).toBe(false);
  });

  it('returns false for emails with consecutive dots', () => {
    expect(isValidEmail('user@domain..com')).toBe(false);
    expect(isValidEmail('us..er@domain.com')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('returns false for emails with multiple @ signs', () => {
    expect(isValidEmail('user@@domain.com')).toBe(false);
    expect(isValidEmail('user@domain@com')).toBe(false);
  });
});

describe('validateContactForm', () => {
  it('returns empty object for valid input', () => {
    const data: ContactFormData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello there!',
    };
    expect(validateContactForm(data)).toEqual({});
  });

  it('returns error for empty name', () => {
    const data: ContactFormData = {
      name: '',
      email: 'john@example.com',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.name).toBe('Name is required');
  });

  it('returns error for whitespace-only name', () => {
    const data: ContactFormData = {
      name: '   ',
      email: 'john@example.com',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.name).toBe('Name is required');
  });

  it('returns error for empty email', () => {
    const data: ContactFormData = {
      name: 'John',
      email: '',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.email).toBe('Email is required');
  });

  it('returns error for whitespace-only email', () => {
    const data: ContactFormData = {
      name: 'John',
      email: '   ',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.email).toBe('Email is required');
  });

  it('returns error for invalid email format', () => {
    const data: ContactFormData = {
      name: 'John',
      email: 'not-an-email',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.email).toBe('Please enter a valid email address');
  });

  it('returns error for empty message', () => {
    const data: ContactFormData = {
      name: 'John',
      email: 'john@example.com',
      message: '',
    };
    const errors = validateContactForm(data);
    expect(errors.message).toBe('Message is required');
  });

  it('returns error for whitespace-only message', () => {
    const data: ContactFormData = {
      name: 'John',
      email: 'john@example.com',
      message: '   \t\n  ',
    };
    const errors = validateContactForm(data);
    expect(errors.message).toBe('Message is required');
  });

  it('returns multiple errors when multiple fields are invalid', () => {
    const data: ContactFormData = {
      name: '',
      email: '',
      message: '',
    };
    const errors = validateContactForm(data);
    expect(errors.name).toBe('Name is required');
    expect(errors.email).toBe('Email is required');
    expect(errors.message).toBe('Message is required');
  });
});
