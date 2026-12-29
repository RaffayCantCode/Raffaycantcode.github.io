import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { categoryLabels } from '../data/projects';
import { linkIcon } from '../utils/linkIcon';

const CardVideo = ({ project }) => {
  const videoRef = useRef(null);
  const [wrapRef, inView] = useInView({ threshold: 0.3, once: false });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = project.videoSpeed || 1;
    if (inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, project.videoSpeed]);

  return (
    <div ref={wrapRef} className="project-card__video">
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

const ProjectCard = ({ project, reverse }) => {
  const [ref, visible] = useInView({ threshold: 0.1 });
  const primaryLink = project.links.find((l) => l.primary) || project.links[0];

  const mediaClass = [
    'project-card__media',
    project.imageFit === 'contain' ? 'project-card__media--contain' : '',
    project.backdrop ? 'project-card__media--layered' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      ref={ref}
      id={`project-${project.id}`}
      className={`project-card reveal ${visible ? 'is-visible' : ''} ${reverse ? 'project-card--reverse' : ''}`}
      aria-labelledby={`t-${project.id}`}
    >
      <Link
        to={`/project/${project.id}`}
        className={mediaClass}
        aria-label={`${project.title} details`}
        tabIndex={-1}
      >
        {project.video ? (
          <CardVideo project={project} />
        ) : project.backdrop ? (
          <>
            <img src={project.backdrop} alt="" className="layered-bg" loading="lazy" />
            <img src={project.image} alt={`${project.title} cover art`} className="layered-fg" loading="lazy" />
          </>
        ) : (
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        )}
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__index">{project.index}</span>
          <span>/</span>
          <span>{categoryLabels[project.category]}</span>
          <span>·</span>
          <span>{project.year}</span>
          {project.isNew && <span className="new-pill">New</span>}
        </div>

        <h3 id={`t-${project.id}`} className="project-card__title">
          <Link to={`/project/${project.id}`}>{project.title}</Link>
        </h3>

        <p className="project-card__desc">{project.shortDescription}</p>

        <div className="tag-list">
          {project.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <Link to={`/project/${project.id}`} className="btn btn-primary btn-sm">
            View details <ArrowRight size={15} className="icon-shift" />
          </Link>
          {primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              {linkIcon(primaryLink.kind, 15)} {primaryLink.text}{' '}
              <ArrowUpRight size={14} className="icon-shift-up" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
