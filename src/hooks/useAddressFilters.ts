import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

/** Lower case, words joined by a dash: "Foot Care" is written ?show=foot-care. */
export const inAddress = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const TYPING_PAUSE_MS = 250;

/**
 * A list's filter, kept in the page's own address (?show=massage&q=back).
 *
 * It used to live only in the page, so Back from a treatment brought the full
 * list, not the one the visitor had chosen. The address is replaced, never
 * added to, so Back still leaves the page in one press.
 */
export function useAddressFilters() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const home = useRef(window.location.pathname);
  const timer = useRef(0);

  const write = useCallback((changes: Record<string, string | null>) => {
    // The page stays up for a moment after its address has gone: leave the new one alone.
    if (window.location.pathname !== home.current) return;
    const next = new URLSearchParams(window.location.search);
    Object.entries(changes).forEach(([name, value]) => (value ? next.set(name, value) : next.delete(name)));
    const search = next.toString();
    if (search !== window.location.search.replace(/^\?/, '')) {
      navigate({ search: search && `?${search}`, hash: window.location.hash }, { replace: true });
    }
  }, [navigate]);

  const q = params.get('q') ?? '';
  const [text, setText] = useState(q);
  const written = useRef(q);

  const writeText = useCallback((value: string) => {
    window.clearTimeout(timer.current);
    written.current = value.trim();
    write({ q: written.current || null });
  }, [write]);

  /** What is in the box shows at once; the address follows when typing stops. */
  const type = useCallback((value: string) => {
    setText(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => writeText(value), TYPING_PAUSE_MS);
  }, [writeText]);

  /** Do not wait for the pause: something is about to be pressed. */
  const settle = useCallback(() => writeText(text), [writeText, text]);

  const change = useCallback((changes: Record<string, string | null>) => {
    window.clearTimeout(timer.current);
    if ('q' in changes) {
      written.current = changes.q ?? '';
      setText(written.current);
    } else {
      written.current = text.trim();
    }
    write({ q: written.current || null, ...changes });
  }, [write, text]);

  // The address changed from outside (the menu, or Back): the box follows it.
  useEffect(() => {
    if (q === written.current) return;
    written.current = q;
    setText(q);
  }, [q]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { params, text, type, settle, change };
}
