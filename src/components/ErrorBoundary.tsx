import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Phone, Home, MapPin, Clock } from 'lucide-react';
import { CLINIC } from '../constants';
import { isDeploySkewError, reloadForFreshDeploy } from '../utils/chunkGuard';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  /** True once we have decided to reload, so we render nothing rather than
   *  flashing the error card during the moment before the page goes away. */
  recovering: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    recovering: false,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    /*
     * The common cause of a crash here is not a bug in the page - it is a tab
     * that was open when a deploy landed, now asking for files that have been
     * renamed. That is recoverable: one reload picks up the current version.
     * The budget in chunkGuard is what stops this becoming a reload loop when
     * the server is genuinely unhealthy.
     */
    if (isDeploySkewError(error)) {
      if (reloadForFreshDeploy()) {
        this.setState({ recovering: true });
        return;
      }
    }

    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.recovering) return null;

    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      /*
       * Written for a patient, not an engineer. Someone who came here to book
       * an appointment and hit a broken screen needs the clinic's phone
       * number more than they need a stack trace.
       */
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 font-sans">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />

            {/*
              The emblem, clinic name, address and opening hours, so the one
              screen shown when everything breaks still looks like the clinic
              and still points to the phone. The emblem is inline SVG, not an
              <img>: the assets are exactly what may have failed to load. It is
              a plain medallion, not a copy of the official mark.
            */}
            <div className="flex items-center gap-3 mb-5 relative">
              <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="shrink-0">
                <circle cx="22" cy="22" r="21" fill="#0f172a" stroke="#14b8a6" strokeWidth="1.5" />
                <circle cx="22" cy="22" r="15" fill="none" stroke="#2dd4bf" strokeWidth="1" opacity="0.5" />
                {/* A small vertical "spine" of beads, echoing the site's motif. */}
                <g fill="#2dd4bf">
                  <circle cx="22" cy="13" r="2" />
                  <circle cx="22" cy="18.5" r="2.2" />
                  <circle cx="22" cy="24" r="2.2" />
                  <circle cx="22" cy="29.5" r="2" />
                </g>
              </svg>
              <span className="font-bold text-white text-lg leading-tight tracking-tight">{CLINIC.name}</span>
            </div>

            <div className="flex items-center gap-2 mb-4 text-amber-300">
              <AlertTriangle size={18} className="shrink-0" />
              <h1 className="text-xl font-bold text-white tracking-tight">
                This page didn&apos;t load
              </h1>
            </div>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Something went wrong at our end, not yours. Reloading usually fixes it.
              If it keeps happening, please call the clinic and we will book you in
              over the phone.
            </p>

            {/* Address and opening hours, read from the one clinic record. */}
            <div className="space-y-3 mb-6 text-sm text-slate-300">
              <div className="flex gap-3">
                <MapPin size={18} className="shrink-0 mt-0.5 text-teal-400" />
                <address className="not-italic leading-relaxed">
                  {CLINIC.address.line1}<br />
                  {CLINIC.address.town}, {CLINIC.address.county} {CLINIC.address.postcode}
                </address>
              </div>
              <div className="flex gap-3">
                <Clock size={18} className="shrink-0 mt-0.5 text-teal-400" />
                <dl className="leading-relaxed space-y-0.5">
                  {CLINIC.openingHours.map((slot) => (
                    <div key={slot.days} className="flex gap-3 justify-between">
                      <dt className="text-slate-400">{slot.days}</dt>
                      <dd>{slot.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => window.location.reload()}
                className="w-full flex items-center justify-center gap-2 py-3 bg-white text-slate-900 hover:bg-slate-200 rounded-xl font-bold tracking-wide transition-colors"
              >
                <RefreshCw size={18} /> Reload the page
              </button>

              <a
                href={`tel:${CLINIC.telephoneLink}`}
                className="w-full flex items-center justify-center gap-2 py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold tracking-wide transition-colors"
              >
                <Phone size={18} /> Call {CLINIC.telephone}
              </a>

              {/*
                A hard navigation, not a router link: the router is part of
                what has just failed, so it cannot be trusted to get us home.
              */}
              <a
                href="/"
                className="w-full flex items-center justify-center gap-2 py-3 border border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl font-medium tracking-wide transition-colors"
              >
                <Home size={18} /> Back to the home page
              </a>
            </div>

            <details className="text-xs text-slate-600">
              <summary className="cursor-pointer hover:text-slate-400 transition-colors">
                Technical details
              </summary>
              <div className="mt-2 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono overflow-auto max-h-32 text-slate-500">
                {this.state.error?.toString() || 'Unknown rendering error occurred.'}
              </div>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
