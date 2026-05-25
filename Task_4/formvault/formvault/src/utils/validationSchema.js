// src/utils/validationSchema.js
import * as Yup from 'yup';

// ── Password strength calculator ──────────────────────────────
export function getPasswordStrength(password) {
  if (!password) return { score: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8)  score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { score, label: 'Weak',   color: '#e84545', percent: 25  };
  if (score <= 3) return { score, label: 'Fair',   color: '#e09a1a', percent: 50  };
  if (score <= 4) return { score, label: 'Good',   color: '#3dbf84', percent: 75  };
  return               { score, label: 'Strong', color: '#2d9e6e', percent: 100 };
}

// ── Username rules ────────────────────────────────────────────
const usernameRules = Yup.string()
  .required('Username is required')
  .min(3, 'Username must be at least 3 characters')
  .max(20, 'Username cannot exceed 20 characters')
  .matches(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores allowed')
  .matches(/^[a-zA-Z]/, 'Username must start with a letter');

// ── Main registration schema ──────────────────────────────────
export const registerSchema = Yup.object({
  username: usernameRules,

  email: Yup.string()
    .required('Email is required')
    .email('Enter a valid email address')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Email format is invalid'
    ),

  phone: Yup.string()
    .required('Phone number is required')
    .matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),

  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),

  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords do not match'),

  bio: Yup.string()
    .max(200, 'Bio cannot exceed 200 characters'),

  skills: Yup.array()
    .min(1, 'Add at least one skill'),

  role: Yup.string()
    .required('Please select a role')
    .oneOf(['developer', 'designer', 'manager', 'analyst', 'other'], 'Select a valid role'),

  website: Yup.string()
    .url('Enter a valid URL (include https://)')
    .nullable()
    .transform(v => v === '' ? null : v),

  terms: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions'),
});

export default registerSchema;
