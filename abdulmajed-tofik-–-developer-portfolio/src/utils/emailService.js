import emailjs from '@emailjs/browser';

const PLACEHOLDER_PATTERN =
  /^(my_|your_|replace_|example|placeholder|changeme|xxx)/i;

function normalizeEnvValue(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const trimmed = value.trim();
  if (!trimmed || PLACEHOLDER_PATTERN.test(trimmed)) {
    return '';
  }
  return trimmed;
}

export function getEmailJsConfig() {
  const serviceId = normalizeEnvValue(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = normalizeEnvValue(
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  );
  const publicKey = normalizeEnvValue(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  return {
    serviceId,
    templateId,
    publicKey,
    configured: Boolean(serviceId && templateId && publicKey),
    missing: [
      !serviceId && 'VITE_EMAILJS_SERVICE_ID',
      !templateId && 'VITE_EMAILJS_TEMPLATE_ID',
      !publicKey && 'VITE_EMAILJS_PUBLIC_KEY',
    ].filter(Boolean),
  };
}

export function isEmailJsConfigured() {
  return getEmailJsConfig().configured;
}

export function buildContactMailtoUrl({
  recipientEmail,
  fullName = '',
  email = '',
  subject = '',
  message = '',
}) {
  const cleanRecipient = (recipientEmail || 'abdulmajedtofik@gmail.com').trim();
  const cleanName = fullName.trim();
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim() || 'Portfolio Contact Inquiry';
  const cleanMessage = message.trim();

  const bodyLines = [];
  if (cleanName) {
    bodyLines.push(`Name: ${cleanName}`);
  }
  if (cleanEmail) {
    bodyLines.push(`Email: ${cleanEmail}`);
  }
  if (bodyLines.length > 0 && cleanMessage) {
    bodyLines.push('');
  }
  if (cleanMessage) {
    bodyLines.push(cleanMessage);
  }

  const params = [`subject=${encodeURIComponent(cleanSubject)}`];
  if (bodyLines.length > 0) {
    params.push(`body=${encodeURIComponent(bodyLines.join('\r\n'))}`);
  }

  return `mailto:${cleanRecipient}?${params.join('&')}`;
}

export async function sendContactEmail({
  fullName,
  email,
  subject,
  message,
  recipientEmail,
  apiEndpoint,
}) {
  const cleanPayload = {
    fullName: fullName.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  const emailJs = getEmailJsConfig();

  if (emailJs.configured) {
    try {
      const response = await emailjs.send(
        emailJs.serviceId,
        emailJs.templateId,
        {
          to_email: recipientEmail,
          to_name: 'Abdulmajed Tofik',
          from_name: cleanPayload.fullName,
          name: cleanPayload.fullName,
          from_email: cleanPayload.email,
          email: cleanPayload.email,
          reply_to: cleanPayload.email,
          subject: cleanPayload.subject,
          title: cleanPayload.subject,
          message: cleanPayload.message,
        },
        {
          publicKey: emailJs.publicKey,
        }
      );

      if (!response || response.status < 200 || response.status >= 300) {
        return {
          delivered: false,
          configured: true,
          provider: 'emailjs',
          code: 'EMAILJS_REJECTED',
          error: 'EmailJS did not confirm message delivery.',
        };
      }

      return {
        delivered: true,
        configured: true,
        provider: 'emailjs',
      };
    } catch (err) {
      const detail =
        err && typeof err === 'object' && typeof err.text === 'string'
          ? err.text.trim()
          : err instanceof Error
            ? err.message
            : '';

      return {
        delivered: false,
        configured: true,
        provider: 'emailjs',
        code: 'EMAILJS_FAILED',
        error: detail
          ? `EmailJS delivery failed: ${detail}`
          : 'EmailJS could not deliver the message. Please check your configuration or use your email app.',
      };
    }
  }

  try {
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    });

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (response.status === 503 && payload && payload.configured === false) {
      return {
        delivered: false,
        configured: false,
        provider: null,
        code: 'NOT_CONFIGURED',
        error: payload.error || '',
      };
    }

    if (!payload) {
      return {
        delivered: false,
        configured: false,
        provider: 'backend',
        code: 'ENDPOINT_UNAVAILABLE',
        error: '',
      };
    }

    if (!response.ok || !payload.ok || !payload.delivered) {
      return {
        delivered: false,
        configured: payload.configured !== false,
        provider: payload.provider || 'backend',
        code: payload.code || 'BACKEND_FAILED',
        error: payload.error || '',
      };
    }

    return {
      delivered: true,
      configured: true,
      provider: payload.provider || 'backend',
    };
  } catch {
    return {
      delivered: false,
      configured: false,
      provider: 'backend',
      code: 'NETWORK_ERROR',
      error: '',
    };
  }
}
