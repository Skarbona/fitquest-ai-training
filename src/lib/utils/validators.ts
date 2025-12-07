// Validation utilities

// Email validation
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  return { valid: true };
}

// Password validation (simpler version - inconsistent with auth/utils.ts)
export function validatePassword(password: string): { valid: boolean; error?: string } {
  if (!password) {
    return { valid: false, error: 'Password is required' };
  }

  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }

  return { valid: true };
}

// Name validation
export function validateName(name: string): { valid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (name.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (name.length > 50) {
    return { valid: false, error: 'Name must be less than 50 characters' };
  }

  return { valid: true };
}

// Activity duration validation
export function validateDuration(duration: number): { valid: boolean; error?: string } {
  if (duration < 1) {
    return { valid: false, error: 'Duration must be at least 1 minute' };
  }

  if (duration > 720) {
    // 12 hours
    return { valid: false, error: 'Duration seems too long' };
  }

  return { valid: true };
}

// Distance validation
export function validateDistance(distance: number): { valid: boolean; error?: string } {
  if (distance < 0) {
    return { valid: false, error: 'Distance must be positive' };
  }

  if (distance > 500) {
    // 500km seems unreasonable
    return { valid: false, error: 'Distance seems too large' };
  }

  return { valid: true };
}

