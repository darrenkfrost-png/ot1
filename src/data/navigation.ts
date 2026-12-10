/**
 * ONE navigation list for the whole site.
 *
 * The sidebar menu, the footer navigation column, the phone bottom dock and
 * the breadcrumb trail all used to carry their own copy of the page names, and
 * they had drifted apart: the team page was "Practitioners" in the sidebar,
 * "Our Team" in the footer and breadcrumb, and "Team" in the dock; Resources
 * was "Resources" / "Patient Resources"; Contact was "Contact" / "Contact Us".
 * A patient who sees three names for one page loses confidence they are in the
 * right place. Every surface now reads the label from here, so a page has the
 * same name everywhere and the lists cannot drift again.
 *
 * One name per page (the canonical choice, kept the most descriptive of the
 * variants already in use):
 *   /dashboard      Recovery Tools
 *   /practitioners  Our Team
 *   /gallery        Patient Guides
 *   /resources      Patient Resources
 *   /faq            Questions
 *   /contact        Contact
 */
import {
  Home,
  Activity,
  HeartPulse,
  Users,
  Image as ImageIcon,
  BookOpen,
  MapPin,
  HelpCircle,
  Mail,
  type LucideIcon,
} from 'lucide-react';

export interface NavPage {
  /** Stable id, used as a React key and to pick subsets (e.g. the dock). */
  id: string;
  path: string;
  /** The one name this page is given on every surface. */
  label: string;
  icon: LucideIcon;
}

export const NAV_PAGES: NavPage[] = [
  { id: 'home', path: '/', label: 'Home', icon: Home },
  { id: 'health-dashboard', path: '/dashboard', label: 'Recovery Tools', icon: Activity },
  { id: 'treatments', path: '/treatments', label: 'Treatments', icon: HeartPulse },
  { id: 'practitioners', path: '/practitioners', label: 'Our Team', icon: Users },
  { id: 'gallery', path: '/gallery', label: 'Patient Guides', icon: ImageIcon },
  { id: 'resources', path: '/resources', label: 'Patient Resources', icon: BookOpen },
  { id: 'locations', path: '/locations', label: 'Locations', icon: MapPin },
  { id: 'faq', path: '/faq', label: 'Questions', icon: HelpCircle },
  { id: 'contact', path: '/contact', label: 'Contact', icon: Mail },
];

/** The three pages the phone dock shows, in the order it shows them. */
export const DOCK_PAGE_IDS = ['home', 'treatments', 'practitioners'] as const;

/**
 * The canonical label for a top-level address, used by the breadcrumb so the
 * trail names a page exactly as the menu does. Returns null for an address the
 * site does not have, so the breadcrumb can say "Page not found" instead of
 * inventing a crumb.
 */
export const navLabelForPath = (pathname: string): string | null => {
  const seg = '/' + (pathname.split('/').filter(Boolean)[0] || '');
  return NAV_PAGES.find((p) => p.path === seg)?.label ?? null;
};
