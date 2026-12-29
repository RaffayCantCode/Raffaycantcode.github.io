import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!isHome) {
      setActive('');
      return undefined;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const href = (id) => (isHome ? `#${id}` : `/#${id}`);
  const renderLink = (id, className, children) =>
    isHome ? (
      <a key={id} href={href(id)} className={className} onClick={() => setOpen(false)}>
        {children}
      </a>
    ) : (
      <Link key={id} to={href(id)} className={className} onClick={() => setOpen(false)}>
        {children}
      </Link>
    );

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label={`${profile.shortName} — home`}>
          <span className="nav__dot" aria-hidden="true" />
          {profile.shortName}
        </Link>

        <nav className="nav__links" aria-label="Main">
          {sections.map((s) =>
            renderLink(s.id, `nav__link ${active === s.id ? 'is-active' : ''}`, s.label)
          )}
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="nav__mobile" aria-hidden={!open}>
        {sections.map((s, i) =>
          renderLink(
            s.id,
            undefined,
            <>
              {s.label} <span>0{i + 1}</span>
            </>
          )
        )}
      </div>
    </header>
  );
};

export default Navbar;
