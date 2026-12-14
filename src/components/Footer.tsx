import { ArrowUp } from 'lucide-react';
import { personal } from '../data/personal';
import { MoonCat } from './Decor';

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night">
      <div className="site-container flex flex-col items-center gap-4 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="flex items-center gap-2.5 text-sm text-mist">
          <MoonCat className="h-6 w-6 text-cream" />© {new Date().getFullYear()} {personal.fullName}
        </p>
        <a href="#home" className="btn btn-ghost min-h-11 px-4 text-sm">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
