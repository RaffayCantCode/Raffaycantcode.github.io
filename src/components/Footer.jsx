import { useState } from 'react';
import { Copy, Check, Mail, ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon, ItchIcon } from './BrandIcons';

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="footer section--dark">
      <div className="container">
        <div className="footer__top">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="footer__title">Let&apos;s build something together.</h2>
            <p className="footer__lead">
              Open to game development, junior developer, and full-stack opportunities.
            </p>
          </div>

          <div className="footer__actions">
            <div className="footer__buttons">
              <button
                type="button"
                className={`btn btn-outline-dark copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-live="polite"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : profile.email}
              </button>
              <a href={`mailto:${profile.email}`} className="btn btn-on-dark">
                <Mail size={16} /> Email me
              </a>
            </div>

            <div className="footer__socials">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <a
                href={profile.socials.itch}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="itch.io"
              >
                <ItchIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bar">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
