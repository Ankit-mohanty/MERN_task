// src/components/ui/InputField.jsx
import styles from './InputField.module.css';

/**
 * Reusable input field with label, error, and icon support.
 * Works with react-hook-form's register().
 */
export default function InputField({
  label,
  name,
  type = 'text',
  placeholder,
  error,
  success,
  register,
  required,
  hint,
  icon,
  rightElement,
  disabled,
  maxLength,
  currentLength,
  ...rest
}) {
  const hasError   = Boolean(error);
  const hasSuccess = Boolean(success) && !hasError;

  return (
    <div className={`${styles.field} ${hasError ? styles.hasError : ''} ${hasSuccess ? styles.hasSuccess : ''}`}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
          {required && <span className={styles.required} aria-hidden="true">*</span>}
        </label>
      )}

      <div className={styles.inputWrapper}>
        {icon && <span className={styles.iconLeft}>{icon}</span>}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={`${styles.input} ${icon ? styles.withIconLeft : ''} ${rightElement ? styles.withIconRight : ''}`}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : hint ? `${name}-hint` : undefined}
          {...(register ? register(name) : {})}
          {...rest}
        />

        {rightElement && (
          <span className={styles.iconRight}>{rightElement}</span>
        )}
      </div>

      {/* Character counter */}
      {maxLength && (
        <div className={styles.counter}>
          <span className={currentLength >= maxLength ? styles.counterMax : ''}>
            {currentLength || 0}/{maxLength}
          </span>
        </div>
      )}

      {/* Error message */}
      {hasError && (
        <p id={`${name}-error`} className={styles.errorMsg} role="alert">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="5.5" stroke="currentColor"/>
            <path d="M6 3.5v3M6 8.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {error}
        </p>
      )}

      {/* Hint message */}
      {hint && !hasError && (
        <p id={`${name}-hint`} className={styles.hint}>{hint}</p>
      )}
    </div>
  );
}
