import { getEnabledSocialLinks, socialLinks } from './socialLinks.js';

export { socialLinks };

export const portfolioConfig = {
  brand: {
    initials: 'AT',
    fullName: 'Abdulmajed Tofik',
    email: socialLinks.email.address,
    profileImage:
      '/assets/aistudio/Professional_Developer_Workspace_Portrait_e741d26f.png',
  },

  // Set configured: true and choose status ('available' | 'freelance' | 'busy')
  // when you want to publish a live availability status.
  availability: {
    configured: false,
    status: 'available',
    customLabel: {
      en: '',
      am: '',
    },
  },

  contact: {
    email: socialLinks.email.address,
    emailHref: socialLinks.email.url,
    apiEndpoint: '/api/contact',
    statusEndpoint: '/api/contact/status',
    location: {
      en: 'Hossana & Addis Ababa, Ethiopia',
      am: 'ሆሳዕና እና አዲስ አበባ፣ ኢትዮጵያ',
    },
  },

  // Upload your PDF to /public/documents/Abdulmajed-Tofik-CV.pdf
  // and set pdfUrl: '/documents/Abdulmajed-Tofik-CV.pdf'.
  cv: {
    pdfUrl: '',
    fileName: 'Abdulmajed-Tofik-CV.pdf',
    lastUpdated: '2026',
  },

  socials: getEnabledSocialLinks(),
};
