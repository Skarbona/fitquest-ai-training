// Server-side validation rules (used in API routes)
export const validateLoginInput = (email: string, password: string) => {
  const errors: string[] = [];

  if (!email) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  return errors;
};

export const validateRegisterInput = (email: string, password: string, name: string) => {
  const errors: string[] = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!email) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  return errors;
};
export const validateActivityInput = (data: any) => {
  const errors: string[] = [];

  if (!data.type) {
    errors.push('Activity type is required');
  }

  if (!data.date) {
    errors.push('Date is required');
  }

  if (data.duration && (data.duration < 1 || data.duration > 720)) {
    errors.push('Duration must be between 1 and 720 minutes');
  }

  if (data.distance && (data.distance < 0 || data.distance > 500)) {
    errors.push('Distance must be between 0 and 500 km');
  }

  return errors;
};

