import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
  facebook: Facebook,
  instagram: Instagram,
  whatsapp: MessageCircle,
  email: Mail,
};

export default function SocialLinks({
  links,
  variant = 'icons',
  className = '',
  iconSize = 17,
  tabIndex,
}) {
  if (!links || links.length === 0) {
    return null;
  }

  if (variant === 'list') {
    return (
      <div className={`contact-socials-list ${className}`.trim()}>
        {links.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.id] || Mail;
          return (
            <a
              key={social.id}
              href={social.url}
              target={social.isExternal ? '_blank' : undefined}
              rel={social.isExternal ? 'noopener noreferrer' : undefined}
              tabIndex={tabIndex}
              className="contact-social-row"
              title={social.name}
              aria-label={
                social.isExternal
                  ? `${social.name} (opens in a new tab)`
                  : `${social.name}: ${social.handle}`
              }
            >
              <Icon size={16} aria-hidden="true" />
              <span className="contact-social-row__name">{social.name}</span>
              <span className="contact-social-row__handle">{social.handle}</span>
              {social.isExternal && (
                <ArrowUpRight
                  size={14}
                  className="contact-social-row__arrow"
                  aria-hidden="true"
                />
              )}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`social-links-row ${className}`.trim()}>
      {links.map((social) => {
        const Icon = SOCIAL_ICON_MAP[social.id] || Mail;
        return (
          <a
            key={social.id}
            href={social.url}
            target={social.isExternal ? '_blank' : undefined}
            rel={social.isExternal ? 'noopener noreferrer' : undefined}
            tabIndex={tabIndex}
            className="social-icon-link"
            data-tooltip={social.name}
            title={social.name}
            aria-label={
              social.isExternal
                ? `${social.name} (opens in a new tab)`
                : `${social.name}: ${social.handle}`
            }
          >
            <Icon size={iconSize} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
