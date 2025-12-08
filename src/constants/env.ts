// Environment variables and configuration
export const BACKEND_API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
export const MONGODB_URI = process.env.MONGODB_URI || '';
export const JWT_SECRET = process.env.JWT_SECRET || '';
export const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET || '';
export const NODE_ENV = process.env.NODE_ENV || 'development';

export const IS_PRODUCTION = NODE_ENV === 'production';
export const IS_DEVELOPMENT = NODE_ENV === 'development';

