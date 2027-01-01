import { ArrowUpRight } from 'lucide-react';
import { linkIcon } from '../utils/linkIcon';
import { sfx } from '../utils/soundEngine';

/** External link button for a project link object */
const ExternalButton = ({ link, size = '', block = false }) => (
  <a
    href={link.url}
    target="_blank"
    rel="noreferrer"
    className={`arcade-btn ${link.primary ? 'arcade-btn--primary' : 'arcade-btn--ghost'} ${size} ${block ? 'arcade-btn--block' : ''}`}
    onClick={sfx.click}
    onMouseEnter={sfx.hover}
  >
    {linkIcon(link.kind)} {link.text} <ArrowUpRight size={15} />
  </a>
);

export default ExternalButton;
