import PageTop from '../components/PageTop';
import { motion, AnimatePresence } from 'motion/react';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, ArrowRight, Clock, ShieldCheck, AlertTriangle, AlertCircle, ChevronDown, Calendar, ExternalLink, Smartphone } from 'lucide-react';
import { useAnalytics } from '../context/AnalyticsContext';
import { useToast } from '../components/ToastSystem';
import { BOOKING_URL, CLINIC } from '../constants';
import { DIRECTIONS_URL } from '../data/clinic';
import { insideDefrost, defrostWebsite } from '../utils/defrost';
import OpeningHours from '../components/OpeningHours';

/*
 * An email address that may wrap after the @ but never inside a word. <wbr>
 * offers a break without adding a character, so copying the address still
 * gives exactly the address. (It used to break anywhere: "wellbei / ng.co.uk".)
 */
function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at < 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

/*
 * The opening times, wrapped between times and never inside one. As one string
 * it broke "8am / – 12 noon" across two lines. The words are CLINIC's own.
 */
function OpeningLine() {
  return (
    <>
      {CLINIC.openingHours.slice(0, 2).map((h, i) => (
        <Fragment key={h.days}>
          {i > 0 && ' · '}
          <span className="whitespace-nowrap">{h.days}, {h.hours}</span>
        </Fragment>
      ))}
    </>
  );
}

export default function ContactPage() {
  /*
   * Inside DEFROST.WORLD this site is static — there is no server for the form
   * to POST to — so we never pretend to send. We hand the visitor their own
   * email client with every word already in it (that genuinely arrives), and
   * the notice above the form offers the phone and the clinic's own website too.
   */
  const inDefrost = insideDefrost();
  const { trackClick } = useAnalytics();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  /*
   * A mistake in what was typed is not a failed send. A mistyped email used to
   * raise the big amber "We could not send that message … Nothing has reached
   * us" box, which reads as the website being broken, while the real reason
   * sat in a toast in the corner that vanished after ten seconds. The problem
   * is now named under each field itself, with the browser's own disappearing
   * bubble turned off (noValidate), and focus goes to the first one to fix.
   */
  type FieldName = 'name' | 'email' | 'message';
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  // After a failed send or a success, move the page and the keyboard focus to
  // the message that explains what happened — it can land off-screen otherwise.
  const failRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (sendFailed && failRef.current) {
      failRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
      failRef.current.focus();
    }
  }, [sendFailed]);
  useEffect(() => {
    if (isSuccess && successRef.current) {
      successRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
      successRef.current.focus();
    }
  }, [isSuccess]);

  const MESSAGE_MAX = 5000;
  const messageLength = formData.message.length;

  /* Shared field styling: a white fill with a 1.5px slate-500 edge (4.8:1, so
     the box is visible per WCAG 1.4.11), a 52px minimum height, and 17px text
     so iOS does not zoom in on focus. */
  const FIELD =
    'w-full min-h-[52px] px-5 py-3 bg-white border-[1.5px] border-slate-500 rounded-2xl text-[17px] text-slate-900 placeholder:text-slate-500 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-700 outline-none transition-all scroll-mt-32 aria-invalid:border-red-700';
  const LABEL = 'block ml-1 mb-1 text-[15px] font-semibold text-slate-800';

  /*
   * Save our number: a vCard built from CLINIC (not retyped), downloaded so an
   * older patient can store the clinic in their phone with its correct name,
   * address and web address rather than copying a number by hand. Works offline
   * once the page has loaded.
   */
  const saveNumber = () => {
    const a = CLINIC.address;
    const web = CLINIC.website.startsWith('http') ? CLINIC.website : `https://${CLINIC.website}`;
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${CLINIC.name}`,
      `ORG:${CLINIC.name}`,
      `TEL;TYPE=WORK,VOICE:${CLINIC.telephoneLink}`,
      `EMAIL;TYPE=WORK:${CLINIC.email}`,
      `ADR;TYPE=WORK:;;${a.line1};${a.town};${a.county};${a.postcode};United Kingdom`,
      `URL:${web}`,
      'END:VCARD',
    ].join('\r\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'osteopathy-wellbeing-ct6.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    trackClick('Save our number (vCard)');
  };

  /*
   * This used to wait two seconds and then announce "Message sent
   * successfully. Our clinical team will respond within 24 hours." Nothing was
   * ever sent. Patients were told their enquiry had arrived and then heard
   * nothing back, because there was nothing to hear back from.
   *
   * Success is now claimed only when the server confirms delivery. Anything
   * else says so and offers a route that does work.
   */
  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSendFailed(false);
    trackClick("Contact Form Submission Started");

    // Client-side validation: collect every problem at once, point at the
    // fields, and never blame the delivery for a typo.
    const errs: Partial<Record<FieldName, string>> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!isValidEmail(formData.email.trim())) errs.email = 'Please check your email address. It should look like name@example.co.uk.';
    if (!formData.message.trim()) errs.message = 'Please write your message.';
    setFieldErrors(errs);
    const firstError = (['name', 'email', 'message'] as FieldName[]).find((f) => errs[f]);
    if (firstError) {
      setIsSubmitting(false);
      const el = document.getElementById(`contact-${firstError}`);
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el?.focus();
      return;
    }

    // No server here: hand the message to the patient's own email client,
    // pre-filled, rather than failing a POST that can never arrive.
    if (inDefrost) {
      trackClick('Contact Form Submitted Inside DEFROST');
      showToast('Opening your email app with your message ready to send to the clinic.', 'info');
      setIsSubmitting(false);
      window.location.href = rescueMailto();
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({ ok: false }));

      if (response.ok && result.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
        showToast('Message sent. We will come back to you as soon as we can.', 'success');
        trackClick('Contact Form Submission Success');
      } else {
        // No toast: the amber panel below carries the same message, announces
        // itself (role="alert") and takes focus, so one notice, not two.
        setSendFailed(true);
        trackClick(`Contact Form Submission Failed: ${result.error ?? response.status}`);
      }
    } catch {
      setSendFailed(true);
      trackClick('Contact Form Submission Failed: network');
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * THE RESCUE ROUTE.
   *
   * When the send fails there is no server to retry against, so the next
   * best thing is to hand the message to the patient's own email client
   * with every word they typed already in it. Nothing is lost and nothing
   * has to be retyped — and unlike the form, this genuinely arrives.
   *
   * mailto: has no formal length limit but clients impose their own, so a
   * very long message can be cut short by the email app. The words stay in
   * the form either way, which is the safety net.
   */
  const rescueMailto = () => {
    const body = [
      formData.message,
      '',
      '---',
      `From: ${formData.name || '(no name given)'}`,
      `Email: ${formData.email || '(none given)'}`,
      formData.phone ? `Phone: ${formData.phone}` : null,
      `Subject: ${formData.subject}`,
    ].filter((l) => l !== null).join('\n');
    return `mailto:${CLINIC.email}?subject=${encodeURIComponent(formData.subject || 'Website enquiry')}` +
      `&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFieldErrors(prev => {
      if (!(name in prev)) return prev;
      const next = { ...prev };
      delete next[name as FieldName];
      return next;
    });
  };

  const errorCount = Object.keys(fieldErrors).length;

  /** Wires a field to its error message, if it has one. */
  const errorProps = (field: FieldName) =>
    fieldErrors[field]
      ? { 'aria-invalid': true as const, 'aria-describedby': `contact-${field}-error` }
      : {};
  const errorText = (field: FieldName) =>
    fieldErrors[field] ? (
      <p id={`contact-${field}-error`} role="alert" className="flex items-center gap-1.5 ml-1 text-sm font-semibold text-red-700">
        <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
        {fieldErrors[field]}
      </p>
    ) : null;

  return (
    <motion.div 
      initial={false}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6"
    >
      {/* THE PAGE HERO - the same panel, eyebrow, headline and lead as Gallery,
          Resources, Locations and Questions. It used to be the top of the left
          column, straight on the wallpaper: the lead measured 4.1:1 and, being
          squeezed into a third of the page, the headline broke into four
          lines. Full width on a solid dark ground it reads the same wherever
          the page is scrolled to. */}
      <PageTop
        icon={MessageSquare}
        eyebrow="Get in touch"
        title={<>Let's start your <span className="text-teal-300">recovery.</span></>}
        lead="Questions about a treatment, times or prices? Send a message, or ring the clinic."
      />

      {/* Side by side only from 1280px up. With the sidebar taking 280px, a
          1024px screen left the form column 254px wide and the details column
          not much more; below 1280px the cards sit in a pair of columns and
          the form takes the full width underneath. */}
      <div className="grid grid-cols-1 xl:grid-cols-12 xl:grid-rows-[auto_1fr] gap-6 xl:gap-x-12">
        {/* The phone card, then the form, then email and address: on a phone the
            form used to start 1,100px down, under all three cards. From 1280px
            the cards share the left column and the form fills the right. */}
        <div className="xl:col-span-5">
          <div className="flex gap-4 sm:gap-5 p-6 sm:p-7 bg-white rounded-[2rem] sm:rounded-[2.5rem] border border-slate-100 shadow-premium group hover:border-teal-500/30 transition-all">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Phone size={24} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[0.8125rem] font-semibold text-slate-600  ">Telephone</p>
              <a href={`tel:${CLINIC.telephoneLink}`} className="text-xl font-bold text-slate-900 hover:text-teal-700 transition-colors block">
                {CLINIC.telephone}
              </a>
              <OpeningHours className="text-sm pt-1" />
              {/* Save the clinic to a phone's contacts, with its correct name
                  and address, rather than copying the number by hand. */}
              <button
                type="button"
                onClick={saveNumber}
                className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl border border-teal-700 px-4 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-700 hover:text-white focus-visible:outline-teal-500"
              >
                <Smartphone size={16} aria-hidden="true" /> Save our number
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="xl:col-span-7 xl:col-start-6 xl:row-start-1 xl:row-span-2">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-8 md:p-14 border border-slate-100 shadow-premium"
              >
                {inDefrost && (
                  <div className="mb-8 rounded-[1.5rem] border border-teal-200 bg-teal-50 p-6 space-y-3">
                    <p className="font-bold text-teal-900">You are viewing this on DEFROST.WORLD</p>
                    <p className="text-sm text-teal-900 leading-relaxed">
                      You can still write your message here — sending it will open your email app
                      with every word ready to go to the clinic. You can also reach us directly:
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={`tel:${CLINIC.telephoneLink}`}
                        onClick={() => trackClick('DEFROST notice: call')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold transition-colors focus-visible:outline-teal-500"
                      >
                        <Phone size={16} aria-hidden="true" /> Call {CLINIC.telephone}
                      </a>
                      <a
                        href={defrostWebsite(CLINIC.website)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackClick('DEFROST notice: own website')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-teal-200 text-teal-800 text-sm font-bold hover:bg-teal-50 transition-colors focus-visible:outline-teal-500"
                        aria-label="Visit our own website — opens in a new tab"
                      >
                        Visit our website
                        <ExternalLink size={12} className="opacity-70" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {/* noValidate: turn off the browser's own disappearing bubble
                    so the clinic's own written messages (below each field) are
                    what the visitor sees, and they stay put. */}
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {errorCount > 1 && (
                    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800">
                      <AlertCircle size={20} aria-hidden="true" className="shrink-0 mt-0.5" />
                      <p className="text-sm font-semibold">Please fix {errorCount} things below, then send again.</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="min-w-0 space-y-2">
                      <label htmlFor="contact-name" className={LABEL}>Full name <span className="font-normal text-slate-600">(required)</span></label>
                      <input
                        required
                        aria-required="true"
                        id="contact-name"
                        autoComplete="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Jane Smith"
                        {...errorProps('name')}
                        className={FIELD}
                      />
                      {errorText('name')}
                    </div>
                    <div className="min-w-0 space-y-2">
                      <label htmlFor="contact-email" className={LABEL}>Email address <span className="font-normal text-slate-600">(required)</span></label>
                      <input
                        required
                        aria-required="true"
                        id="contact-email"
                        autoComplete="email"
                        type="email"
                        inputMode="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. jane@example.co.uk"
                        {...errorProps('email')}
                        className={FIELD}
                      />
                      {errorText('email')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="min-w-0 space-y-2">
                      <label htmlFor="contact-phone" className={LABEL}>Phone number <span className="font-normal text-slate-600">(optional)</span></label>
                      <input
                        id="contact-phone"
                        autoComplete="tel"
                        type="tel"
                        inputMode="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 07700 900000"
                        className={FIELD}
                      />
                    </div>
                    <div className="min-w-0 space-y-2">
                      <label htmlFor="contact-subject" className={LABEL}>Subject</label>
                      {/* appearance-none hides the native arrow, so a drawn one
                          is added back — otherwise the choice looks like typed
                          text, not a menu. */}
                      <div className="relative">
                        <select
                          id="contact-subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`${FIELD} appearance-none pr-12 cursor-pointer`}
                        >
                          <option>General Enquiry</option>
                          <option>Booking Request</option>
                          <option>Treatment Information</option>
                          <option>Feedback</option>
                        </select>
                        <ChevronDown size={20} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600" />
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-2">
                    <label htmlFor="contact-message" className={LABEL}>Message <span className="font-normal text-slate-600">(required)</span></label>
                    <textarea
                      required
                      aria-required="true"
                      id="contact-message"
                      name="message"
                      maxLength={MESSAGE_MAX}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you today?"
                      aria-describedby={messageLength > 4000 ? 'contact-message-counter' : undefined}
                      {...errorProps('message')}
                      className={`${FIELD} min-h-[10rem] py-3 resize-y`}
                    />
                    {/* The server keeps the first 5,000 characters; the counter
                        appears before anyone nears that, so nothing is dropped
                        without warning. */}
                    {messageLength > 4000 && (
                      <p id="contact-message-counter" className="ml-1 text-sm font-medium text-slate-600" aria-live="polite">
                        {messageLength.toLocaleString('en-GB')} / {MESSAGE_MAX.toLocaleString('en-GB')} characters
                      </p>
                    )}
                    {errorText('message')}
                  </div>

                  {sendFailed && (
                    <div
                      ref={failRef}
                      role="alert"
                      tabIndex={-1}
                      className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-6 flex gap-4 scroll-mt-32 focus:outline-none"
                    >
                      <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                      <div className="space-y-3">
                        <p className="font-bold text-amber-900">
                          We could not send that message
                        </p>
                        <p className="text-sm text-amber-900 leading-relaxed">
                          Nothing has reached us, so please do not wait for a reply to this. Booking
                          online works and reaches the clinic directly — or call us if it is urgent.
                        </p>
                        {/* First, because it carries their words with it. Full
                            width on a phone so it is an easy target. */}
                        <a
                          href={rescueMailto()}
                          onClick={() => trackClick('Contact Failure: Rescued By Email')}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold transition-colors focus-visible:outline-teal-500"
                        >
                          <Mail size={16} aria-hidden="true" /> Send this by email instead
                        </a>
                        <p className="text-sm text-amber-900 leading-relaxed">
                          That opens your email app with everything you have written already in it,
                          addressed to the clinic — nothing to retype.
                        </p>
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-900 text-white text-sm font-bold hover:bg-amber-800 transition-colors focus-visible:outline-amber-700"
                          aria-label="Book online instead — opens our booking system in a new tab"
                        >
                          <Calendar size={16} /> Book online instead
                          <ExternalLink size={12} className="opacity-70" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-4">
                    <button
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="w-full py-6 bg-teal-700 hover:bg-teal-800 text-white rounded-3xl font-bold text-xl transition-all shadow-xl shadow-teal-600/20 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale group"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={24} />
                          Send Message
                          <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4">
                     <div className="flex items-center gap-2 text-[0.8125rem] font-semibold text-slate-600  ">
                        <Clock size={12} className="shrink-0 text-teal-700" aria-hidden="true" />
                        <span><OpeningLine /></span>
                     </div>
                     <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-teal-800 underline underline-offset-4">
                        <Phone size={16} className="shrink-0" aria-hidden="true" />
                        <span>Rather talk? <span className="whitespace-nowrap">{CLINIC.telephone}</span></span>
                     </a>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                ref={successRef}
                role="status"
                tabIndex={-1}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full bg-teal-700 rounded-[2.5rem] md:rounded-[4rem] p-8 sm:p-12 md:p-16 text-center flex flex-col items-center justify-center text-white space-y-8 scroll-mt-32 focus:outline-none"
              >
                <div className="w-32 h-32 rounded-[3rem] bg-white/20 flex items-center justify-center mb-4">
                   <CheckCircle2 size={64} className="text-white" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-display font-medium tracking-tight">Message sent.</h2>
                  {/* This promised that "a clinical associate has been notified
                      and will contact you shortly" — a job title the clinic
                      does not use, and a reply time nobody has agreed to. The
                      toast and the email card both say "as soon as we can". */}
                  <p className="text-xl text-white font-light max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has reached the clinic and we will reply as soon as we can.
                    If it is urgent, please ring{' '}
                    <a href={`tel:${CLINIC.telephoneLink}`} className="font-semibold underline underline-offset-4 whitespace-nowrap">
                      {CLINIC.telephone}
                    </a>.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-10 py-4 bg-white text-teal-900 rounded-2xl font-bold text-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="p-6 sm:p-8 bg-slate-950 rounded-[2rem] sm:rounded-[3rem] text-white relative overflow-hidden group mt-6">
             <div className="relative z-10 flex items-center gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white/10 flex items-center justify-center text-teal-400 shrink-0">
                  <ShieldCheck size={32} aria-hidden="true" />
                </div>
                <div>
                   <h2 className="text-lg font-bold">What happens to your message</h2>
                   {/*
                     * This said "kept in line with GDPR": a legal claim made on
                     * the clinic's behalf, with nothing to point to. It should
                     * link the clinic's privacy statement instead — but that
                     * page (CLINIC.policies.privacy) shows only its heading;
                     * checked in a real browser, its document area is empty.
                     * A link to a blank page would be a second false comfort,
                     * so the claim is gone and the link waits for a real
                     * privacy notice from the clinic.
                     */}
                   <p className="mt-1 text-slate-200 text-base">What you send here goes to the clinic and is used only to answer your message. It travels over an encrypted connection. If you would like to know how the clinic keeps your details, please ask.</p>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
          </div>
        </div>

        {/* Email and address */}
        <div className="xl:col-span-5 xl:col-start-1 xl:row-start-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6 content-start">
          <div className="@container flex gap-4 sm:gap-5 p-6 sm:p-7 bg-white rounded-[2rem] sm:rounded-[2.5rem] border border-slate-100 shadow-premium group hover:border-teal-500/30 transition-all">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Mail size={24} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-[0.8125rem] font-semibold text-slate-600  ">Email</p>
              {/* Breaks after the @ if it must, never in the middle of a
                  word ("wellbei / ng.co.uk"). */}
              <a href={`mailto:${CLINIC.email}`} className="text-sm @min-[20.5rem]:text-base font-bold text-slate-900 hover:text-teal-700 transition-colors block break-words">
                <EmailText email={CLINIC.email} />
              </a>
              <p className="text-sm text-slate-600 font-medium">We answer as soon as we can</p>
            </div>
          </div>

          <div className="flex gap-4 sm:gap-5 p-6 sm:p-7 bg-white rounded-[2rem] sm:rounded-[2.5rem] border border-slate-100 shadow-premium group hover:border-teal-500/30 transition-all">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <MapPin size={24} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[0.8125rem] font-semibold text-slate-600  ">The Clinic</p>
              <p className="text-xl font-bold text-slate-900">{CLINIC.address.town}, {CLINIC.address.county}</p>
              <p className="text-sm text-slate-600 font-medium">{CLINIC.address.line1}, {CLINIC.address.postcode}</p>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl border border-teal-700 px-4 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-700 hover:text-white focus-visible:outline-teal-500">
                <MapPin size={16} aria-hidden="true" /> Get directions <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
