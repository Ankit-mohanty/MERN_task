// src/pages/Register.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast from 'react-hot-toast';
import { registerSchema } from '../utils/validationSchema';
import { useUsers } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';
import PasswordStrength from '../components/ui/PasswordStrength';
import styles from './Register.module.css';

export default function Register() {
  const { addUser } = useUsers();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword]        = useState(false);
  const [showConfirmPw, setShowConfirmPw]      = useState(false);
  const [isSubmitting, setIsSubmitting]        = useState(false);
  const [submitSuccess, setSubmitSuccess]      = useState(false);
  const [previewName, setPreviewName]          = useState('');
  const [previewRole, setPreviewRole]          = useState('');
  const [bioLength, setBioLength]              = useState(0);

  // ── React Hook Form setup ──────────────────────────────────
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, dirtyFields, isValid },
    control,
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: 'onChange',   // Real-time validation
    defaultValues: {
      username: '', email: '', phone: '',
      password: '', confirmPassword: '',
      bio: '', role: '', website: '',
      skills: [{ value: '' }],
      terms: false,
    },
  });

  // Dynamic skills field array
  const { fields, append, remove } = useFieldArray({ control, name: 'skills' });

  // Watch fields for live preview
  const watchedUsername = watch('username');
  const watchedRole     = watch('role');
  const watchedPassword = watch('password');
  const watchedBio      = watch('bio');

  // Live preview updates
  useEffect(() => { setPreviewName(watchedUsername || ''); }, [watchedUsername]);
  useEffect(() => { setPreviewRole(watchedRole || ''); }, [watchedRole]);
  useEffect(() => { setBioLength(watchedBio?.length || 0); }, [watchedBio]);

  // ── Form submission ────────────────────────────────────────
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate network delay for realism
      await new Promise(r => setTimeout(r, 900));

      // Extract skill values from field array
      const skillValues = data.skills
        .map(s => s.value?.trim())
        .filter(Boolean);

      const user = addUser({
        ...data,
        skills: skillValues,
      });

      login(); // Simulate authentication
      setSubmitSuccess(true);

      toast.success(`Welcome, @${user.username}!`, {
        duration: 4000,
        icon: '🎉',
      });

      setTimeout(() => navigate('/dashboard'), 1600);
    } catch (err) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset();
    setBioLength(0);
    toast('Form reset.', { icon: '↺' });
  };

  if (submitSuccess) {
    return (
      <main className={`page-wrapper ${styles.page}`}>
        <div className={`container ${styles.successWrapper}`}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="var(--success)" strokeWidth="2.5"/>
                <path d="M12 20l6 6 10-12" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>Registration Complete!</h2>
            <p>Redirecting to your dashboard…</p>
            <div className={styles.progressBar}><div className={styles.progressFill}/></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={`page-wrapper ${styles.page}`}>
      <div className={`container ${styles.layout}`}>

        {/* Left: Form */}
        <section className={styles.formSection}>
          <div className={styles.formHeader}>
            <h1 className={styles.title}>Create Account</h1>
            <p className={styles.subtitle}>All fields marked <span className={styles.req}>*</span> are required.</p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className={styles.form}
            noValidate
          >
            {/* ── Identity ── */}
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Identity</legend>

              <InputField
                label="Username"
                name="username"
                placeholder="e.g. mango_dev"
                register={register}
                error={errors.username?.message}
                success={dirtyFields.username && !errors.username}
                required
                hint="3–20 chars, letters/numbers/underscores, must start with a letter"
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                }
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                register={register}
                error={errors.email?.message}
                success={dirtyFields.email && !errors.email}
                required
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M1 5l7 5 7-5" stroke="currentColor" strokeWidth="1.4"/>
                  </svg>
                }
              />

              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="10-digit mobile number"
                register={register}
                error={errors.phone?.message}
                success={dirtyFields.phone && !errors.phone}
                required
                hint="Indian mobile number (starts with 6-9)"
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="4" y="1" width="8" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/>
                    <circle cx="8" cy="12" r="0.8" fill="currentColor"/>
                  </svg>
                }
              />
            </fieldset>

            {/* ── Password ── */}
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Security</legend>

              <InputField
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                register={register}
                error={errors.password?.message}
                required
                rightElement={
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword(v => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 2l12 12M6.67 6.77A3 3 0 0110.5 10.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                        <path d="M1.5 8s2-4.5 6.5-4.5c1.28 0 2.42.35 3.39.88M11.7 11.8C10.57 12.5 9.1 13 7.5 13 3 13 1.5 8 1.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1.5 8s2-4.5 6.5-4.5S14.5 8 14.5 8s-2 4.5-6.5 4.5S1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.4"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
                      </svg>
                    )}
                  </button>
                }
              />

              {/* Password strength meter */}
              <PasswordStrength password={watchedPassword} />

              <InputField
                label="Confirm Password"
                name="confirmPassword"
                type={showConfirmPw ? 'text' : 'password'}
                placeholder="Repeat your password"
                register={register}
                error={errors.confirmPassword?.message}
                success={dirtyFields.confirmPassword && !errors.confirmPassword}
                required
                rightElement={
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowConfirmPw(v => !v)}
                    aria-label={showConfirmPw ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPw ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 2l12 12M6.67 6.77A3 3 0 0110.5 10.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                        <path d="M1.5 8s2-4.5 6.5-4.5c1.28 0 2.42.35 3.39.88M11.7 11.8C10.57 12.5 9.1 13 7.5 13 3 13 1.5 8 1.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1.5 8s2-4.5 6.5-4.5S14.5 8 14.5 8s-2 4.5-6.5 4.5S1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.4"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
                      </svg>
                    )}
                  </button>
                }
              />
            </fieldset>

            {/* ── Profile ── */}
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Profile</legend>

              {/* Role select */}
              <div className={styles.fieldGroup}>
                <label className={styles.selectLabel} htmlFor="role">
                  Role <span className={styles.req}>*</span>
                </label>
                <select
                  id="role"
                  className={`${styles.select} ${errors.role ? styles.selectError : ''}`}
                  {...register('role')}
                >
                  <option value="">Select your role…</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="manager">Manager</option>
                  <option value="analyst">Analyst</option>
                  <option value="other">Other</option>
                </select>
                {errors.role && (
                  <p className={styles.errorMsg}>{errors.role.message}</p>
                )}
              </div>

              {/* Bio with character counter */}
              <div className={styles.fieldGroup}>
                <div className={styles.bioLabelRow}>
                  <label className={styles.selectLabel} htmlFor="bio">Bio</label>
                  <span className={`${styles.charCount} ${bioLength >= 200 ? styles.charMax : ''}`}>
                    {bioLength}/200
                  </span>
                </div>
                <textarea
                  id="bio"
                  className={`${styles.textarea} ${errors.bio ? styles.selectError : ''}`}
                  placeholder="Tell us about yourself…"
                  maxLength={200}
                  rows={3}
                  {...register('bio')}
                />
                {errors.bio && (
                  <p className={styles.errorMsg}>{errors.bio.message}</p>
                )}
              </div>

              <InputField
                label="Website"
                name="website"
                type="url"
                placeholder="https://yoursite.com"
                register={register}
                error={errors.website?.message}
                hint="Optional — include https://"
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M2 8h12M8 2c-2 1.5-3 3.6-3 6s1 4.5 3 6M8 2c2 1.5 3 3.6 3 6s-1 4.5-3 6" stroke="currentColor" strokeWidth="1.4"/>
                  </svg>
                }
              />
            </fieldset>

            {/* ── Dynamic Skills ── */}
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>
                Skills
                <span className={styles.legendBadge}>{fields.length}</span>
              </legend>

              {errors.skills?.root && (
                <p className={styles.errorMsg}>{errors.skills.root.message}</p>
              )}
              {typeof errors.skills?.message === 'string' && (
                <p className={styles.errorMsg}>{errors.skills.message}</p>
              )}

              <div className={styles.skillsList}>
                {fields.map((field, index) => (
                  <div key={field.id} className={styles.skillRow}>
                    <input
                      className={styles.skillInput}
                      placeholder={`Skill ${index + 1} (e.g. React)`}
                      {...register(`skills.${index}.value`)}
                    />
                    {fields.length > 1 && (
                      <button
                        type="button"
                        className={styles.removeSkillBtn}
                        onClick={() => remove(index)}
                        aria-label="Remove skill"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={styles.addSkillBtn}
                onClick={() => append({ value: '' })}
                disabled={fields.length >= 10}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Add Skill
              </button>
            </fieldset>

            {/* ── Terms ── */}
            <div className={styles.terms}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  {...register('terms')}
                />
                <span>
                  I agree to the{' '}
                  <button type="button" className={styles.termsLink}>Terms of Service</button>
                  {' '}and{' '}
                  <button type="button" className={styles.termsLink}>Privacy Policy</button>
                </span>
              </label>
              {errors.terms && (
                <p className={styles.errorMsg}>{errors.terms.message}</p>
              )}
            </div>

            {/* ── Actions ── */}
            <div className={styles.actions}>
              <Button
                type="submit"
                loading={isSubmitting}
                fullWidth
                size="lg"
              >
                {isSubmitting ? 'Creating Account…' : 'Create Account'}
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={handleReset}
                disabled={isSubmitting}
              >
                Reset Form
              </Button>
            </div>
          </form>
        </section>

        {/* Right: Live Preview */}
        <aside className={styles.previewSection}>
          <div className={styles.previewHeader}>
            <h2 className={styles.previewTitle}>Live Preview</h2>
            <span className={styles.liveDot} aria-hidden="true"/>
          </div>

          <div className={styles.previewCard}>
            {/* Avatar */}
            <div className={styles.previewAvatar}>
              {previewName ? previewName[0].toUpperCase() : '?'}
            </div>

            <div className={styles.previewInfo}>
              <p className={styles.previewUsername}>
                {previewName ? `@${previewName}` : '@username'}
              </p>
              {previewRole && (
                <span className={styles.previewRole}>{previewRole}</span>
              )}
            </div>

            {watchedBio && (
              <p className={styles.previewBio}>{watchedBio}</p>
            )}
          </div>

          {/* Validation status */}
          <div className={styles.statusPanel}>
            <h3 className={styles.statusTitle}>Field Status</h3>
            {[
              { key: 'username',        label: 'Username'     },
              { key: 'email',           label: 'Email'        },
              { key: 'phone',           label: 'Phone'        },
              { key: 'password',        label: 'Password'     },
              { key: 'confirmPassword', label: 'Confirm PW'   },
              { key: 'role',            label: 'Role'         },
              { key: 'terms',           label: 'Terms'        },
            ].map(f => {
              const isDirty = dirtyFields[f.key];
              const hasErr  = Boolean(errors[f.key]);
              return (
                <div key={f.key} className={styles.statusRow}>
                  <span className={styles.statusLabel}>{f.label}</span>
                  <span className={`${styles.statusDot} ${
                    !isDirty ? styles.dotNeutral :
                    hasErr   ? styles.dotError :
                               styles.dotOk
                  }`}/>
                </div>
              );
            })}
          </div>
        </aside>

      </div>
    </main>
  );
}
