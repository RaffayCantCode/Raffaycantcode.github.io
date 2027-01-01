import { useEffect, useRef, useState } from 'react';
import { Copy, Check, Mail, ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { useArcade } from '../context/arcade';
import { useInView } from '../hooks/useInView';
import { sfx } from '../utils/soundEngine';
import { GithubIcon, LinkedinIcon, ItchIcon } from './BrandIcons';

const socials = [
  { href: profile.socials.github, label: 'GitHub', Icon: GithubIcon },
  { href: profile.socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: profile.socials.itch, label: 'itch.io', Icon: ItchIcon },
];

const Countdown = ({ run }) => {
  const [n, setN] = useState(9);
  const timer = useRef(null);
  useEffect(() => {
    if (!run) return undefined;
    timer.current = setInterval(() => setN((v) => (v <= 0 ? 9 : v - 1)), 1000);
    return () => clearInterval(timer.current);
  }, [run]);
  return <span className="continue-tag__num">{n}</span>;
};

const Footer = () => {
  const { addScore } = useArcade();
  const [copied, setCopied] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.2, once: false });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      sfx.coin();
      if (!copied) addScore(100);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="footer" ref={ref}>
      <div className="container">
        <div className="footer__top">
          <div className="footer__copy">
            <div className="footer__head-row">
              <span className="sec-num" aria-hidden="true">
                04
              </span>
              <span className="continue-tag">
                CONTINUE? <Countdown run={inView} />
              </span>
            </div>
            <h2 className="footer__title">Let&apos;s build something worth shipping.</h2>
            <p className="footer__lead">
              Open to game development, junior software engineering, AI tooling, and full-stack roles — remote or on-site.
            </p>
          </div>

          <div className="footer__deck">
            <div className="footer__deck-head">
              <span>DIRECT CHANNEL</span>
              <span>RAWALPINDI, PK</span>
            </div>
            <div className="footer__deck-body">
              <button
                type="button"
                className={`arcade-btn arcade-btn--primary arcade-btn--block copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-live="polite"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Address copied (+100 PTS)' : profile.email}</span>
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="arcade-btn arcade-btn--block"
                onClick={sfx.click}
              >
                <Mail size={16} /> Open Mail Client
              </a>

              <div className="footer__socials">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                    onMouseEnter={sfx.hover}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bar">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>ALL GAMES, AI TOOLS &amp; SITES BUILT FROM SCRATCH</span>
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              sfx.click();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            TOP <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
