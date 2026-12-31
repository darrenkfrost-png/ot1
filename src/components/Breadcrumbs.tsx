import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { usePageContext } from '../context/PageContextContext';
import { cn } from '../lib/utils';
import { TREATMENTS, PRACTITIONERS } from '../data';
import { NAV_PAGES, navLabelForPath } from '../data/navigation';

export default function Breadcrumbs() {
  const location = useLocation();
  const { pageContext } = usePageContext();

  // Root path doesn't need breadcrumbs usually, but we can show it if we want.
  // Actually, standard practice is to hide breadcrumbs on the homepage, 
  // but let's show it if requested, or just hide on root.
  if (location.pathname === '/') {
    return null;
  }

  const pathParts = location.pathname.split('/').filter(Boolean);

  /*
   * Only addresses the site really has get a trail. An unknown address used
   * to be title-cased into invented crumbs - /services/osteopathy showed
   * "Home / Services / osteopathy", and "Services" was itself a link to
   * another missing page. Visitors from the clinic's old Google links will
   * arrive on addresses like that, so they get Home and a plain
   * "Page not found" instead.
   */
  // Derived from the one shared navigation list, so the real addresses here
  // can never drift from the menu's.
  const SECTIONS = NAV_PAGES.filter((p) => p.path !== '/').map((p) => p.path.slice(1));
  // Lower-cased because the router matches addresses regardless of case.
  const first = (pathParts[0] || '').toLowerCase();
  const isRealAddress =
    (pathParts.length === 1 && SECTIONS.includes(first)) ||
    (pathParts.length === 2 && (first === 'treatments' || first === 'practitioners'));

  const getBreadcrumbLabel = (path: string, index: number, parts: string[]) => {
    if (index === 0) {
      // First-level pages are named from the one shared navigation list, so the
      // trail calls a page exactly what the menu and footer call it. The
      // fallback title-cases only an address the list does not have.
      return navLabelForPath('/' + path) ?? (path.charAt(0).toUpperCase() + path.slice(1));
    } else if (index === 1) {
      // Detail pages
      const parent = parts[0];
      if (parent === 'treatments') {
        const treatment = TREATMENTS.find(t => t.id === path);
        return treatment ? treatment.title : 'Unknown Treatment';
      }
      if (parent === 'practitioners') {
        const practitioner = PRACTITIONERS.find(p => p.id === path);
        return practitioner ? practitioner.name : 'Unknown Practitioner';
      }
    }
    return path;
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-8 w-full">
      {/* A list that scrolls sideways clips anything drawn outside it, and the
          focus indicator is drawn 7px outside each link - so the first crumb
          showed no focus at all. 8px of inner room, cancelled by an equal
          negative margin, lets it fit without moving anything.
          The trail sits straight on the wallpaper, which runs from near-black
          to a mid-grey emblem ring, so its links are slate-100 (they were
          slate-300, about 4:1 on the grey) and the separators slate-300. */}
      <ol className="flex items-center space-x-2 text-sm text-slate-100 overflow-x-auto whitespace-nowrap custom-scrollbar px-2 pt-2 pb-2 -mx-2 -mt-2">
        <li className="flex shrink-0 items-center">
          <Link 
            to="/" 
            className="flex items-center gap-1.5 hover:text-teal-300 transition-colors focus-visible:outline-teal-500 rounded p-1"
          >
            <Home size={14} />
            <span className="font-medium">Home</span>
          </Link>
        </li>
        
        {!isRealAddress && (
          <li className="flex items-center">
            <ChevronRight size={14} className="mx-1 text-slate-300 shrink-0" />
            <span className="font-semibold text-white ml-1 px-1" aria-current="page">
              Page not found
            </span>
          </li>
        )}

        {isRealAddress && pathParts.map((part, index) => {
          const isLast = index === pathParts.length - 1;
          const href = `/${pathParts.slice(0, index + 1).join('/')}`;
          
          return (
            <li key={href} className={cn('flex items-center', isLast ? 'min-w-0' : 'shrink-0')}>
              <ChevronRight size={14} className="mx-1 text-slate-300 shrink-0" />
              {isLast ? (
                <span className="font-semibold text-white ml-1 min-w-0 truncate sm:max-w-xs px-1" aria-current="page">
                  {getBreadcrumbLabel(part, index, pathParts)}
                </span>
              ) : (
                <Link 
                  to={href}
                  className="ml-1 hover:text-teal-300 font-medium transition-colors focus-visible:outline-teal-500 rounded p-1 truncate max-w-[150px] sm:max-w-xs"
                >
                  {getBreadcrumbLabel(part, index, pathParts)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
