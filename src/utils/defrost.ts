/**
 * Running inside DEFROST.WORLD.
 *
 * This clinic site can be hosted on its own domain OR pulled into
 * DEFROST.WORLD (defrost-world.com), where it is served as static files in a
 * sandboxed frame at /sites/<slug>/. Inside that frame the host sets
 * `window.__defrostWebsite` to the clinic's own website address, and its own
 * voice/Oracle layer reads the page over the top.
 *
 * In that frame there is no server, so anything that needs one — the contact
 * form's /api/contact delivery — cannot run. We never fake a success: we detect
 * the frame and route the visitor to something that genuinely works (a
 * pre-written email, the phone, or the clinic's own website).
 *
 * On the clinic's own domain this is all inert: `__defrostWebsite` is undefined,
 * so insideDefrost() is false and nothing changes.
 */

declare global {
  interface Window {
    /** Set by DEFROST.WORLD to the owner's own website; absent elsewhere. */
    __defrostWebsite?: string;
  }
}

/** True only when the page is being served inside the DEFROST.WORLD frame. */
export function insideDefrost(): boolean {
  try {
    return typeof window.__defrostWebsite === 'string' && window.__defrostWebsite.length > 0;
  } catch {
    return false;
  }
}

/**
 * The owner's own website address, as DEFROST supplies it. Falls back to the
 * clinic's known website so a link out is never empty. Returns '' only if
 * neither is available.
 */
export function defrostWebsite(fallback = ''): string {
  try {
    const w = window.__defrostWebsite;
    if (typeof w === 'string' && w.length > 0) return w;
  } catch {
    /* no window */
  }
  return fallback;
}

export {};
