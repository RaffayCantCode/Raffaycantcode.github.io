import { useInView } from '../hooks/useInView';

const X = { left: 220, right: 580 };

/**
 * Curved dotted connector weaving between alternating project cards.
 */
const ProjectConnector = ({ from = 'left', to = 'right', label }) => {
  const [ref, visible] = useInView({ threshold: 0.4 });
  const x1 = X[from];
  const x2 = X[to];
  const d = `M ${x1} 6 C ${x1} 58, ${x2} 46, ${x2} 98`;

  return (
    <div ref={ref} className={`connector ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <svg className="connector__svg" viewBox="0 0 800 104" preserveAspectRatio="none">
        <path className="connector__path connector__path--idle" d={d} />
        <path className="connector__path connector__path--active" d={d} />
      </svg>
      <span className="connector__anchor" style={{ left: `${(x1 / 800) * 100}%`, top: '6px' }} />
      <span
        className="connector__anchor connector__anchor--end"
        style={{ left: `${(x2 / 800) * 100}%`, top: '98px' }}
      />
      {label && (
        <span className="connector__pill">
          <i />
          {label}
          <i />
        </span>
      )}
      <span className="connector__stem">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
};

export default ProjectConnector;
