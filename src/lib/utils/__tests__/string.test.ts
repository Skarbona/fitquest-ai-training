import {
  isValidEmail,
  isValidPassword,
  isValidUrl,
  sanitizeString,
  truncate,
  capitalize,
  titleCase,
} from '../string';

describe('string utils', () => {
  describe('isValidEmail', () => {
    it('validates correct email', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
    });

    it('rejects invalid email', () => {
      expect(isValidEmail('invalid')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });
  });

  describe('isValidPassword', () => {
    it('validates password with 8+ characters', () => {
      expect(isValidPassword('password123')).toBe(true);
    });

    it('rejects password with less than 8 characters', () => {
      expect(isValidPassword('pass')).toBe(false);
    });
  });

  describe('isValidUrl', () => {
    it('validates correct URL', () => {
      expect(isValidUrl('https://example.com')).toBe(true);
    });

    it('rejects invalid URL', () => {
      expect(isValidUrl('not a url')).toBe(false);
    });
  });

  describe('sanitizeString', () => {
    it('removes dangerous characters', () => {
      expect(sanitizeString('Hello<script>')).toBe('Helloscript');
    });
  });

  describe('truncate', () => {
    it('truncates long string', () => {
      const result = truncate('This is a long string', 10);
      expect(result).toBe('This is...');
    });

    it('does not truncate short string', () => {
      expect(truncate('Short', 10)).toBe('Short');
    });
  });

  describe('capitalize', () => {
    it('capitalizes first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });
  });

  describe('titleCase', () => {
    it('converts to title case', () => {
      expect(titleCase('hello world')).toBe('Hello World');
    });
  });
});

