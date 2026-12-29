import { ArrowUpRight } from 'lucide-react';
import { linkIcon } from '../utils/linkIcon';

/** External link button for a project link object */
const ExternalButton = ({ link, size = '', block = false }) => (
  <a
    href={link.url}
    target="_blank"
    rel="noreferrer"
    className={`btn ${link.primary ? 'btn-primary' : 'btn-outline'} ${size}`}
    style={block ? { width: '100%' } : undefined}
  >
    {linkIcon(link.kind)} {link.text} <ArrowUpRight size={15} className="icon-shift-up" />
  </a>
);

export default ExternalButton;
