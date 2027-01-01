import { Gamepad2, Globe, FileText, Download } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';

// Icon for a project link `kind`: play | github | live | docs | download
export const linkIcon = (kind, size = 16) => {
  switch (kind) {
    case 'play':
      return <Gamepad2 size={size} />;
    case 'github':
      return <GithubIcon size={size} />;
    case 'live':
      return <Globe size={size} />;
    case 'download':
      return <Download size={size} />;
    default:
      return <FileText size={size} />;
  }
};
