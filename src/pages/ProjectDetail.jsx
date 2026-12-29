import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Gauge, Maximize2 } from 'lucide-react';
import { projects, categoryLabels } from '../data/projects';
import ExternalButton from '../components/ExternalButton';
import LightboxModal from '../components/LightboxModal';

const CaseMedia = ({ project }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = project.videoSpeed || 1;
  }, [project]);

  if (project.video) {
    return (
      <div className="case__media">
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
      </div>
    );
  }

  if (project.backdrop) {
    return (
      <div className="case__media case__media--layered">
        <img className="case__backdrop" src={project.backdrop} alt="" />
        <img className="case__cover" src={project.image} alt={`${project.title} cover art`} />
      </div>
    );
  }

  return (
    <div className={`case__media ${project.imageFit === 'contain' ? 'case__media--contain' : ''}`}>
      <img src={project.image} alt={`${project.title} preview`} />
    </div>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const idx = projects.findIndex((p) => p.id === id);
  const project = projects[idx];
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    document.title = project
      ? `${project.title} — Muhammad Raffay Asif`
      : 'Project not found — Muhammad Raffay Asif';
    return () => {
      document.title = 'Muhammad Raffay Asif — Game Developer';
    };
  }, [project]);

  if (!project) {
    return (
      <div className="container not-found">
        <span className="eyebrow">404</span>
        <h1>Not found.</h1>
        <p className="section-lead">That project doesn&apos;t exist.</p>
        <Link to="/#projects" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    );
  }

  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const gallery = project.extraImages || [];

  return (
    <article className="case">
      <div className="container">
        <div className="case__topbar fade-up">
          <Link to="/#projects" className="back-link">
            <ArrowLeft size={17} /> All projects
          </Link>
          <span className="case__counter">
            <b>{project.index}</b> / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <header className="case__header">
          <div className="fade-up delay-1">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                {categoryLabels[project.category]} · {project.year}
              </span>
              {project.isNew && <span className="new-pill">New</span>}
            </div>
            <h1 className="case__title">{project.title}</h1>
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
                <span className="mono">01</span> Overview
              </h2>
              <p>{project.description}</p>
              {project.details.summary.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
              {project.details.highlight && <p className="callout">{project.details.highlight}</p>}
            </section>

            <section className="case__block">
              <h2>
                <span className="mono">02</span> What I built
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
                  <span className="mono">03</span> Controls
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
                  <span className="mono">{project.controls ? '04' : '03'}</span> Gallery
                </h2>
                <div className="gallery">
                  {gallery.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      className="gallery__item"
                      onClick={() => setLightbox(i)}
                      aria-label={`Open screenshot ${i + 1}`}
                    >
                      <img src={img} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
                      <span className="gallery__zoom" aria-hidden="true">
                        <Maximize2 size={13} />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="case__aside">
            <div className="side-card">
              <h3>Details</h3>
              <dl>
                {(project.highlights || []).map((h) => (
                  <div key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Category</dt>
                  <dd>{categoryLabels[project.category]}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>
            </div>

            <div className="side-card">
              <h3>Links</h3>
              <div className="side-card__links">
                {project.links.map((l) => (
                  <ExternalButton key={l.url} link={l} block />
                ))}
              </div>
            </div>
          </aside>
        </div>

        <nav className="pager" aria-label="More projects">
          <Link to={`/project/${prev.id}`} className="pager__card">
            <span className="pager__label">
              <ArrowLeft size={13} /> Previous · {prev.index}
            </span>
            <span className="pager__title">{prev.title}</span>
          </Link>
          <span className="pager__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <Link to={`/project/${next.id}`} className="pager__card pager__card--next">
            <span className="pager__label">
              Next · {next.index} <ArrowRight size={13} />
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
        />
      )}
    </article>
  );
};

export default ProjectDetail;
