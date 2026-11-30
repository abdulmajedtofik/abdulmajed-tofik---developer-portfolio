export const socialLinks = {
  github: {
    name: 'GitHub',
    url: 'https://github.com/abdulmajedtofik',
    handle: '@abdulmajedtofik',
    enabled: true,
  },

  linkedin: {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdulmajed-tofik-aa484627b/',
    handle: 'Abdulmajed Tofik',
    enabled: true,
  },

  telegram: {
    name: 'Telegram',
    url: 'https://t.me/Aaa3240',
    handle: '@Aaa3240',
    enabled: true,
  },

  facebook: {
    name: 'Facebook',
    url: 'https://facebook.com/abdulmajedtofik',
    handle: '@abdulmajedtofik',
    enabled: true,
  },

  instagram: {
    name: 'Instagram',
    url: '',
    enabled: false,
  },

  whatsapp: {
    name: 'WhatsApp',
    url: 'https://wa.me/251927957272',
    handle: '+251 92 795 7272',
    enabled: true,
  },

  email: {
    name: 'Email',
    url: 'mailto:abdulmajedtofik@gmail.com',
    address: 'abdulmajedtofik@gmail.com',
    enabled: true,
  },
};

function isValidSocialUrl(id, url) {
  if (typeof url !== 'string') {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  if (id === 'email') {
    return trimmed.startsWith('mailto:') && trimmed.includes('@');
  }
  // Never allow mailto: or raw email addresses as Facebook, Instagram, or web profile URLs
  if (trimmed.startsWith('mailto:') || !/^https?:\/\//i.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getEnabledSocialLinks() {
  return Object.entries(socialLinks)
    .filter(([id, item]) => Boolean(item && item.enabled && isValidSocialUrl(id, item.url)))
    .map(([id, item]) => ({
      id,
      name: item.name,
      url: item.url.trim(),
      handle: item.handle || item.address || item.url.trim(),
      isExternal: id !== 'email',
    }));
}
