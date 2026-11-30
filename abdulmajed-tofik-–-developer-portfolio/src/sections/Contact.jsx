import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';
import { socialLinks } from '../data/socialLinks.js';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';
import {
  buildContactMailtoUrl,
  isEmailJsConfigured,
  sendContactEmail,
} from '../utils/emailService.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ prefilledSubject }) {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [subjectHighlighted, setSubjectHighlighted] = useState(false);
  const [deliveryConfigured, setDeliveryConfigured] = useState(() =>
    isEmailJsConfigured() ? true : null
  );

  const submitLockRef = useRef(false);
  const lastSentSignatureRef = useRef('');
  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };

  useEffect(() => {
    if (isEmailJsConfigured()) {
      setDeliveryConfigured(true);
      return undefined;
    }

    let active = true;
    fetch(portfolioConfig.contact.statusEndpoint, {
      headers: { Accept: 'application/json' },
    })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) {
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (data && typeof data.configured === 'boolean') {
          setDeliveryConfigured(data.configured);
        } else {
          setDeliveryConfigured(false);
        }
      })
      .catch(() => {
        if (active) {
          setDeliveryConfigured(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (prefilledSubject && prefilledSubject.text) {
      setFormData((prev) => ({
        ...prev,
        subject: prefilledSubject.text,
      }));
      setErrors((prev) => ({ ...prev, subject: '' }));
      setSubjectHighlighted(true);
      const timer = window.setTimeout(() => setSubjectHighlighted(false), 1800);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [prefilledSubject]);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'fullName' && (trimmed.length < 2 || trimmed.length > 120)) {
      return t.contact.validation.nameRequired;
    }
    if (field === 'email') {
      if (!trimmed) return t.contact.validation.emailRequired;
      if (!EMAIL_REGEX.test(trimmed) || trimmed.length > 160) {
        return t.contact.validation.emailInvalid;
      }
    }
    if (field === 'subject' && (trimmed.length < 3 || trimmed.length > 200)) {
      return t.contact.validation.subjectRequired;
    }
    if (field === 'message' && (trimmed.length < 15 || trimmed.length > 4000)) {
      return t.contact.validation.messageRequired;
    }
    return '';
  };

  const validate = () => {
    const fields = ['fullName', 'email', 'subject', 'message'];
    const nextErrors = {};
    let firstInvalidField = null;

    fields.forEach((field) => {
      const msg = validateField(field, formData[field]);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      }
    });

    setErrors(nextErrors);
    if (firstInvalidField && fieldRefs[firstInvalidField]?.current) {
      fieldRefs[firstInvalidField].current.focus();
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const msg = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
    if (status.type) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleBlur = (field) => {
    if (formData[field].trim().length === 0) {
      return;
    }
    const msg = validateField(field, formData[field]);
    if (msg) {
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(portfolioConfig.contact.email);
      }
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const mailtoFallbackUrl = buildContactMailtoUrl({
    recipientEmail: portfolioConfig.contact.email,
    fullName: formData.fullName,
    email: formData.email,
    subject: formData.subject,
    message: formData.message,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitLockRef.current || isSubmitting) {
      return;
    }

    setStatus({ type: '', text: '' });

    if (!validate()) {
      return;
    }

    const signature = [
      formData.fullName.trim(),
      formData.email.trim().toLowerCase(),
      formData.subject.trim(),
      formData.message.trim(),
    ].join('::');

    if (
      lastSentSignatureRef.current &&
      lastSentSignatureRef.current === signature
    ) {
      setStatus({
        type: 'info',
        text: t.contact.feedback.duplicateNotice,
      });
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await sendContactEmail({
        fullName: formData.fullName,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        recipientEmail: portfolioConfig.contact.email,
        apiEndpoint: portfolioConfig.contact.apiEndpoint,
      });

      if (result.delivered) {
        lastSentSignatureRef.current = signature;
        setDeliveryConfigured(true);
        setStatus({
          type: 'success',
          text: t.contact.feedback.sentSuccess,
        });
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: '',
        });
        setErrors({});
        return;
      }

      if (result.code === 'NOT_CONFIGURED') {
        setDeliveryConfigured(false);
        setStatus({
          type: 'info',
          text: t.contact.feedback.notConfiguredNotice,
        });
        return;
      }

      if (result.code === 'INVALID_API_KEY') {
        setDeliveryConfigured(false);
        setStatus({
          type: 'error',
          text: t.contact.feedback.invalidServerKeyError,
        });
        return;
      }

      if (
        result.code === 'ENDPOINT_UNAVAILABLE' ||
        result.code === 'NETWORK_ERROR'
      ) {
        setDeliveryConfigured(false);
        setStatus({
          type: 'error',
          text: t.contact.feedback.endpointUnavailableError,
        });
        return;
      }

      setStatus({
        type: 'error',
        text: result.error || t.contact.feedback.sendError,
      });
    } catch {
      setStatus({
        type: 'error',
        text: t.contact.feedback.sendError,
      });
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (submitLockRef.current || isSubmitting) {
      return;
    }
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setStatus({ type: '', text: '' });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.contact.kicker}</p>
          <h2 className="section-heading">{t.contact.heading}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-layout">
          <aside className="contact-info">
            <h3 className="contact-info__title">{t.contact.directInfoTitle}</h3>

            <div className="contact-info__list">
              <div className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact-info__email-wrap">
                  <span className="contact-info__label">
                    {t.contact.emailLabel}
                  </span>
                  <div className="contact-info__email-row">
                    <a
                      href={portfolioConfig.contact.emailHref}
                      className="contact-info__value contact-info__link"
                    >
                      {portfolioConfig.contact.email}
                    </a>
                    <button
                      type="button"
                      className={`copy-email-btn ${emailCopied ? 'is-copied' : ''}`}
                      onClick={handleCopyEmail}
                      aria-label={t.contact.copyEmail}
                    >
                      {emailCopied ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>{t.contact.copiedEmail}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>{t.contact.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-info__label">
                    {t.contact.locationLabel}
                  </span>
                  <p className="contact-info__value">
                    {portfolioConfig.contact.location[language] ||
                      portfolioConfig.contact.location.en}
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-direct-cta">
              <Button
                variant="secondary"
                size="sm"
                href={portfolioConfig.contact.emailHref}
                className="contact-direct-cta__btn"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{t.contact.emailDirectBtn}</span>
              </Button>

              {socialLinks.whatsapp?.enabled && socialLinks.whatsapp?.url && (
                <Button
                  variant="secondary"
                  size="sm"
                  href={socialLinks.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direct-cta__btn"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{t.contact.whatsappDirectBtn}</span>
                </Button>
              )}
            </div>

            <div className="contact-socials-block">
              <span className="contact-info__label">
                {t.contact.socialsLabel}
              </span>
              <SocialLinks links={portfolioConfig.socials} variant="list" />
            </div>

            {deliveryConfigured === false && (
              <div className="contact-config-note">
                <Info size={17} aria-hidden="true" />
                <div>
                  <strong>{t.contact.integrationWarningTitle}</strong>
                  <p>{t.contact.integrationWarningBody}</p>
                </div>
              </div>
            )}
          </aside>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            aria-label={t.contact.heading}
          >
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-full-name" className="form-label">
                  {t.contact.form.fullName}
                </label>
                <input
                  ref={fieldRefs.fullName}
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  disabled={isSubmitting}
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  placeholder={t.contact.form.fullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'contact-full-name-error' : undefined
                  }
                  className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                />
                {errors.fullName && (
                  <p
                    id="contact-full-name-error"
                    className="form-error"
                    role="alert"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  {t.contact.form.email}
                </label>
                <input
                  ref={fieldRefs.email}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  disabled={isSubmitting}
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder={t.contact.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="form-error"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                {t.contact.form.subject}
              </label>
              <input
                ref={fieldRefs.subject}
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={200}
                disabled={isSubmitting}
                value={formData.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                onBlur={() => handleBlur('subject')}
                placeholder={t.contact.form.subjectPlaceholder}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? 'contact-subject-error' : undefined
                }
                className={`form-input ${errors.subject ? 'has-error' : ''} ${
                  subjectHighlighted ? 'is-highlighted' : ''
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="form-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="contact-message" className="form-label">
                  {t.contact.form.message}
                </label>
                <span className="form-char-count tabular-nums">
                  {formData.message.trim().length} {t.contact.form.charsLabel} ·{' '}
                  {t.contact.form.messageMinHint}
                </span>
              </div>
              <textarea
                ref={fieldRefs.message}
                id="contact-message"
                name="message"
                rows={5}
                maxLength={4000}
                disabled={isSubmitting}
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                placeholder={t.contact.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className={`form-input form-textarea ${
                  errors.message ? 'has-error' : ''
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {status.text && (
              <div
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'success' && (
                  <CheckCircle2 size={17} aria-hidden="true" />
                )}
                {status.type === 'error' && (
                  <AlertCircle size={17} aria-hidden="true" />
                )}
                {status.type === 'info' && (
                  <Info size={17} aria-hidden="true" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="form-actions">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2
                    size={15}
                    className="btn-spinner"
                    aria-hidden="true"
                  />
                ) : (
                  <Send size={15} aria-hidden="true" />
                )}
                <span>
                  {isSubmitting
                    ? t.contact.form.submitting
                    : t.contact.form.submit}
                </span>
              </Button>

              <Button variant="secondary" href={mailtoFallbackUrl}>
                <span>{t.contact.form.openEmailClient}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </Button>

              <Button
                type="button"
                variant="ghost"
                disabled={isSubmitting}
                onClick={handleReset}
              >
                {t.contact.form.reset}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
