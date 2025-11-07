// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
  // Trip endpoints
  TRIPS: {
    BASE: '/trips',
    GET_ALL: '/trips',
    GET_BY_ID: (id) => `/trips/${id}`,
    CREATE: '/trips',
    UPDATE: (id) => `/trips/${id}`,
    DELETE: (id) => `/trips/${id}`,
  },
  // Booking endpoints
  BOOKINGS: {
    BASE: '/bookings',
    CREATE: '/bookings',
    MY_BOOKINGS: '/bookings/my-bookings',
    CANCEL: (id) => `/bookings/${id}/cancel`,
  },
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

// Booking Status
export const BOOKING_STATUS = {
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  PENDING: 'pending',
  COMPLETED: 'completed',
};

// Payment Methods
export const PAYMENT_METHODS = {
  CARD: 'card',
  PAYPAL: 'paypal',
  WALLET: 'wallet',
};

// Trip Constants
export const TRIP_CONSTANTS = {
  MAX_SEATS_PER_BOOKING: 4,
  MIN_SEATS: 1,
  MAX_SEATS: 100,
  MIN_PRICE: 1,
  MAX_PRICE: 1000,
};

// Seat Status
export const SEAT_STATUS = {
  AVAILABLE: 'available',
  SELECTED: 'selected',
  OCCUPIED: 'occupied',
  UNAVAILABLE: 'unavailable',
};

// Date and Time Formats
export const DATE_FORMATS = {
  DISPLAY_DATE: 'MMMM DD, YYYY',
  DISPLAY_TIME: 'HH:mm',
  DISPLAY_DATETIME: 'MMMM DD, YYYY HH:mm',
  API_DATE: 'YYYY-MM-DD',
  API_TIME: 'HH:mm:ss',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  REMEMBERED_EMAIL: 'rememberedEmail',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Error Messages
export const ERROR_MESSAGES = {
  // Auth errors
  AUTH: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_EXISTS: 'User already exists with this email',
    SESSION_EXPIRED: 'Session expired. Please login again.',
    UNAUTHORIZED: 'You are not authorized to access this resource',
    FORBIDDEN: 'Access forbidden',
  },
  // Trip errors
  TRIP: {
    NOT_FOUND: 'Trip not found',
    SEATS_UNAVAILABLE: 'Not enough seats available',
    INVALID_SEAT: 'Invalid seat selection',
    PAST_DATE: 'Cannot book trips in the past',
  },
  // Booking errors
  BOOKING: {
    NOT_FOUND: 'Booking not found',
    CANCELLATION_FAILED: 'Failed to cancel booking',
    ALREADY_CANCELLED: 'Booking is already cancelled',
  },
  // General errors
  GENERAL: {
    NETWORK_ERROR: 'Network error. Please check your connection.',
    SERVER_ERROR: 'Server error. Please try again later.',
    VALIDATION_ERROR: 'Please check your input and try again.',
    UNKNOWN_ERROR: 'An unknown error occurred.',
  },
};

// Success Messages
export const SUCCESS_MESSAGES = {
  // Auth success
  AUTH: {
    LOGIN_SUCCESS: 'Login successful!',
    REGISTER_SUCCESS: 'Registration successful! Please login.',
    LOGOUT_SUCCESS: 'Logout successful!',
  },
  // Trip success
  TRIP: {
    CREATE_SUCCESS: 'Trip created successfully!',
    UPDATE_SUCCESS: 'Trip updated successfully!',
    DELETE_SUCCESS: 'Trip deleted successfully!',
  },
  // Booking success
  BOOKING: {
    CREATE_SUCCESS: 'Booking confirmed successfully!',
    CANCELLATION_SUCCESS: 'Booking cancelled successfully!',
    PAYMENT_SUCCESS: 'Payment processed successfully!',
  },
};

// Validation Rules
export const VALIDATION_RULES = {
  USER: {
    NAME: {
      MIN_LENGTH: 2,
      MAX_LENGTH: 50,
    },
    EMAIL: {
      MAX_LENGTH: 100,
    },
    PASSWORD: {
      MIN_LENGTH: 6,
      MAX_LENGTH: 100,
    },
  },
  TRIP: {
    FROM_TO: {
      MIN_LENGTH: 2,
      MAX_LENGTH: 50,
    },
    PRICE: {
      MIN: 1,
      MAX: 1000,
    },
    SEATS: {
      MIN: 1,
      MAX: 100,
    },
  },
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'HRMS Dashboard',
  APP_VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@hrms.com',
  SUPPORT_PHONE: '+1-555-123-4567',
  COMPANY_NAME: 'PSQUARE COMPANY',
  COMPANY_ADDRESS: '123 Business Street, City, State 12345',
};

// Theme Colors
export const COLORS = {
  PRIMARY: '#3498db',
  PRIMARY_DARK: '#2980b9',
  SECONDARY: '#2c3e50',
  SUCCESS: '#27ae60',
  WARNING: '#f39c12',
  ERROR: '#e74c3c',
  INFO: '#3498db',
  LIGHT: '#ecf0f1',
  DARK: '#2c3e50',
  WHITE: '#ffffff',
  GRAY: {
    100: '#f8f9fa',
    200: '#e9ecef',
    300: '#dee2e6',
    400: '#ced4da',
    500: '#adb5bd',
    600: '#6c757d',
    700: '#495057',
    800: '#343a40',
    900: '#212529',
  },
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  XS: 0,
  SM: 576,
  MD: 768,
  LG: 992,
  XL: 1200,
  XXL: 1400,
};

// Demo Accounts (for development only)
export const DEMO_ACCOUNTS = {
  ADMIN: {
    email: 'admin@hrms.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  USER: {
    email: 'user@hrms.com',
    password: 'user123',
    name: 'Demo User',
    role: 'user',
  },
};

// Default Values
export const DEFAULTS = {
  TRIP: {
    TOTAL_SEATS: 40,
    PRICE: 50,
    TIME: '08:00',
  },
  PAGINATION: {
    PAGE_SIZE: 10,
    CURRENT_PAGE: 1,
  },
  SEARCH: {
    DEBOUNCE_TIME: 300, // milliseconds
  },
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_PAYMENT: true,
  ENABLE_SEAT_SELECTION: true,
  ENABLE_BOOKING_CANCELLATION: true,
  ENABLE_ADMIN_PANEL: true,
  ENABLE_USER_REGISTRATION: true,
};

// Export all constants as a single object for easy importing
export default {
  API_ENDPOINTS,
  USER_ROLES,
  BOOKING_STATUS,
  PAYMENT_METHODS,
  TRIP_CONSTANTS,
  SEAT_STATUS,
  DATE_FORMATS,
  STORAGE_KEYS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES,
  APP_CONFIG,
  COLORS,
  BREAKPOINTS,
  DEMO_ACCOUNTS,
  DEFAULTS,
  FEATURE_FLAGS,
};