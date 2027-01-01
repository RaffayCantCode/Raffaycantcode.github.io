import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Gauge, Maximize2 } from 'lucide-react';
import { projects, categoryLabels, cartridgeTypes } from '../data/projects';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';
import ExternalButton from '../components/ExternalButton';
import LightboxModal from '../components/LightboxModal';

const normalize = (g) => (typeof g === 'string' ? { src: g, caption: '' } : g);

const CaseMedia = ({ project }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = project.videoSpeed || 1;
  }, [project]);

  let inner;
  if (project.video) {
    inner = (
      <>
        <video
          ref={videoRef}
          src={project.video}
          poster={project.image}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={(e) => {
            e.currentTarget.playbackRate = project.videoSpeed || 1;
          }}
        />
        {project.videoSpeed && project.videoSpeed !== 1 && (
          <span className="case__video-badge">
            <Gauge size={13} /> {project.videoSpeed}× gameplay
          </span>
        )}
      </>
    );
  } else if (project.backdrop) {
    inner = (
      <>
        <img className="case__backdrop" src={project.backdrop} alt="" />
        <img className="case__cover" src={project.image} alt={`${project.title} cover art`} />
      </>
    );
  } else {
    inner = <img src={project.image} alt={`${project.title} preview`} className={project.pixelArt ? 'is-pixel' : ''} />;
  }

  return (
    <div
      className={`case__media crt-frame ${project.backdrop ? 'case__media--layered' : ''} ${
        project.imageFit === 'contain' ? 'case__media--contain' : ''
      }`}
    >
      {inner}
    </div>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const { unlock } = useArcade();
  const idx = projects.findIndex((p) => p.id === id);
  const project = projects[idx];
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    document.title = project ? `${project.title} — Muhammad Raffay Asif` : '404 — Muhammad Raffay Asif';
    if (project) {
      unlock('COIN_OP');
      if (project.id === 'riko-ai') unlock('MEET_RIKO');
    }
    return () => {
      document.title = 'Muhammad Raffay Asif — Games, Local AI & Web Software';
    };
  }, [project, unlock]);

  if (!project) {
    return (
      <div className="container not-found">
        <p className="not-found__code">ERR // 404</p>
        <h1>Entry not found.</h1>
        <p className="section-lead">That project ID is missing from the archive.</p>
        <Link to="/projects" className="arcade-btn arcade-btn--primary">
          <ArrowLeft size={16} /> View All Projects
        </Link>
      </div>
    );
  }

  const cart = cartridgeTypes[project.category];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const gallery = (project.extraImages || []).map(normalize);
  let n = 2;
  const num = () => String(++n).padStart(2, '0');

  return (
    <article className={`case tone-${cart.tone}`}>
      <div className="container">
        <div className="case__topbar fade-up">
          <Link to="/projects" className="back-link" onClick={sfx.click}>
            <ArrowLeft size={16} /> ALL PROJECTS
          </Link>
          <span className="case__counter">
            CAT-<b>{project.index}</b> / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <header className="case__header">
          <div className="fade-up delay-1">
            <div className="case__eyebrow-row">
              <span className={`cart-code tone-${cart.tone}`}>{cart.code}</span>
              <span className="case__cat-meta">
                {categoryLabels[project.category]} · {project.year}
              </span>
              {project.inDevelopment && (
                <span className="present-pill" title="Currently in active development">
                  <i className="present-dot" aria-hidden="true" /> PRESENT · ACTIVE DEV
                </span>
              )}
              {project.isNew && <span className="stamp-inline">NEW RELEASE</span>}
            </div>
            <h1 className="case__title">
              {project.logo && <img src={project.logo} alt="" className="case__logo is-pixel" />}
              {project.title}
            </h1>
            <p className="case__type">{project.type}</p>
          </div>

          <div className="case__header-side fade-up delay-2">
            <div className="tag-list">
              {project.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="case__links">
              {project.links.map((l) => (
                <ExternalButton key={l.url} link={l} />
              ))}
            </div>
          </div>
        </header>

        <div className="fade-up delay-3">
          <CaseMedia project={project} />
        </div>

        <div className="case__body">
          <div className="case__main">
            <section className="case__block">
              <h2>
                <span className="case__num">01</span> Overview
              </h2>
              <p>{project.description}</p>
              {project.details.summary.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
              {project.details.highlight && <p className="callout">{project.details.highlight}</p>}
            </section>

            <section className="case__block">
              <h2>
                <span className="case__num">02</span> Engineering &amp; Architecture
              </h2>
              <ol className="numbered">
                {project.contributions.map((c) => (
                  <li key={c}>
                    <span>{c}</span>
                  </li>
                ))}
              </ol>
            </section>

            {project.controls && (
              <section className="case__block">
                <h2>
                  <span className="case__num">{num()}</span> Controls &amp; Bindings
                </h2>
                <dl className="controls-table">
                  {project.controls.map((c) => (
                    <div key={c.action}>
                      <dt>{c.action}</dt>
                      <dd>{c.input}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {gallery.length > 0 && (
              <section className="case__block">
                <h2>
                  <span className="case__num">{num()}</span> Media Captures
                </h2>
                <div className={`gallery ${gallery.some((g) => g.caption) ? 'gallery--captioned' : ''}`}>
                  {gallery.map((img, i) => (
                    <figure key={img.src + i} className="gallery__fig">
                      <button
                        type="button"
                        className="gallery__item crt-frame"
                        onClick={() => {
                          sfx.click();
                          setLightbox(i);
                        }}
                        aria-label={`Open ${img.caption || `screenshot ${i + 1}`}`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption || `${project.title} screenshot ${i + 1}`}
                          loading="lazy"
                          className={project.pixelArt ? 'is-pixel' : ''}
                        />
                        <span className="gallery__zoom" aria-hidden="true">
                          <Maximize2 size={13} />
                        </span>
                      </button>
                      {img.caption && <figcaption>{img.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="case__aside">
            <div className="side-card">
              <h3>SPECIFICATION</h3>
              <dl>
                {(project.highlights || []).map((h) => (
                  <div key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Discipline</dt>
                  <dd>{categoryLabels[project.category]}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Release</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>
            </div>

            <div className="side-card">
              <h3>ACCESS</h3>
              <div className="side-card__links">
                {project.links.map((l) => (
                  <ExternalButton key={l.url} link={l} block />
                ))}
              </div>
            </div>
          </aside>
        </div>

        <nav className="pager" aria-label="More projects">
          <Link to={`/project/${prev.id}`} className="pager__card" onClick={() => sfx.load()}>
            <span className="pager__label">
              <ArrowLeft size={13} /> PREV // CAT-{prev.index}
            </span>
            <span className="pager__title">{prev.title}</span>
          </Link>
          <Link to={`/project/${next.id}`} className="pager__card pager__card--next" onClick={() => sfx.load()}>
            <span className="pager__label">
              NEXT // CAT-{next.index} <ArrowRight size={13} />
            </span>
            <span className="pager__title">{next.title}</span>
          </Link>
        </nav>
      </div>

      {lightbox !== null && (
        <LightboxModal
          images={gallery}
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(null)}
          title={project.title}
          pixel={project.pixelArt}
        />
      )}
    </article>
  );
};

export default ProjectDetail;
