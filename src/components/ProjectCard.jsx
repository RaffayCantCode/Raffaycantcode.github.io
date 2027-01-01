import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { categoryLabels, cartridgeTypes } from '../data/projects';
import { linkIcon } from '../utils/linkIcon';
import { sfx } from '../utils/soundEngine';

const CardVideo = ({ project }) => {
  const videoRef = useRef(null);
  const [wrapRef, inView] = useInView({ threshold: 0.3, once: false });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = project.videoSpeed || 1;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, project.videoSpeed]);

  return (
    <div ref={wrapRef} className="cart__video">
      <video
        ref={videoRef}
        src={project.video}
        poster={project.image}
        muted
        loop
        playsInline
        preload="none"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = project.videoSpeed || 1;
        }}
      />
    </div>
  );
};

const ProjectCard = ({ project, order = 0, wide = false }) => {
  const [ref, visible] = useInView({ threshold: 0.08 });
  const primaryLink = project.links.find((l) => l.primary) || project.links[0];
  const cart = cartridgeTypes[project.category];

  const mediaClass = [
    'cart__media',
    project.imageFit === 'contain' ? 'cart__media--contain' : '',
    project.backdrop ? 'cart__media--layered' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      ref={ref}
      id={`project-${project.id}`}
      className={`cart tone-${cart.tone} reveal ${visible ? 'is-visible' : ''} ${wide ? 'cart--wide' : ''}`}
      style={{ transitionDelay: `${Math.min(order, 4) * 45}ms` }}
      aria-labelledby={`t-${project.id}`}
      onMouseEnter={sfx.hover}
    >
      <div className="cart__bar">
        <span className="cart__tab" aria-hidden="true" />
        <span className="cart__id">CAT-{project.index}</span>
        <span className="cart__kind">{cart.code}</span>
        <span className="cart__ridges" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        {project.inDevelopment && (
          <span className="present-pill" title="Currently in active development">
            <i className="present-dot" aria-hidden="true" /> PRESENT
          </span>
        )}
        <span className="cart__year">{project.year}</span>
      </div>

      <div className="cart__inner">
        <Link
          to={`/project/${project.id}`}
          className={mediaClass}
          aria-label={`${project.title} case study`}
          tabIndex={-1}
          onClick={() => sfx.load()}
        >
          <div className="cart__screen">
            {project.video ? (
              <CardVideo project={project} />
            ) : project.backdrop ? (
              <>
                <img src={project.backdrop} alt="" className="layered-bg" loading="lazy" />
                <img src={project.image} alt={`${project.title} cover art`} className="layered-fg" loading="lazy" />
              </>
            ) : (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className={project.pixelArt ? 'is-pixel' : ''}
              />
            )}
          </div>
          {project.isNew && <span className="stamp-new">NEW RELEASE</span>}
        </Link>

        <div className="cart__body">
          <div className="cart__meta">
            <span>{categoryLabels[project.category]}</span>
            <span aria-hidden="true">/</span>
            <span>{project.status}</span>
          </div>

          <h3 id={`t-${project.id}`} className="cart__title">
            {project.logo && <img src={project.logo} alt="" className="cart__logo is-pixel" />}
            <Link to={`/project/${project.id}`} onClick={() => sfx.load()}>
              {project.title}
            </Link>
          </h3>

          <p className="cart__type">{project.type}</p>
          <p className="cart__desc">{project.shortDescription}</p>

          {wide && project.highlights && (
            <dl className="cart__specs">
              {project.highlights.map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="tag-list">
            {project.tags.slice(0, wide ? 7 : 5).map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>

          <div className="cart__actions">
            <Link
              to={`/project/${project.id}`}
              className="arcade-btn arcade-btn--primary arcade-btn--sm"
              onClick={() => sfx.load()}
            >
              Case Study <ArrowRight size={14} />
            </Link>
            {primaryLink && (
              <a
                href={primaryLink.url}
                target="_blank"
                rel="noreferrer"
                className="arcade-btn arcade-btn--sm"
                onClick={sfx.click}
              >
                {linkIcon(primaryLink.kind, 14)} {primaryLink.text} <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
