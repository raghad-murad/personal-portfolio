import { personal } from '../data/personal';
import {GitHubIcon, LinkedInIcon, WhatsAppIcon} from './Decor';

export const socials = [
  { id: 'github', label: 'GitHub', url: personal.links.github, Icon: GitHubIcon },
  { id: 'linkedin', label: 'LinkedIn', url: personal.links.linkedin, Icon: LinkedInIcon },
  { id: 'whatsapp', label: 'WhatsApp', url: personal.links.whatsapp, Icon: WhatsAppIcon },
].filter((s) => s.url);
