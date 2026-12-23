import { CLINIC } from '../data/clinic';

/*
 * The opening times as a small description list, one row per span, so they
 * scan in a glance instead of being glued into one line with " | " or " · "
 * that wrapped mid-phrase. The row covering the visitor's own weekday is
 * tagged "Today" — but there is no "open now" claim, because bank holidays and
 * one-off closures are not known here. The words are CLINIC's own.
 */

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function rowCoversToday(daysLabel: string, todayName: string): boolean {
  const parts = daysLabel.split(/\s*[–-]\s*/);
  if (parts.length === 2) {
    const start = WEEKDAYS.indexOf(parts[0].trim());
    const end = WEEKDAYS.indexOf(parts[1].trim());
    const today = WEEKDAYS.indexOf(todayName);
    if (start >= 0 && end >= 0 && today >= 0) {
      return start <= end ? today >= start && today <= end : today >= start || today <= end;
    }
  }
  return daysLabel.trim() === todayName;
}

export default function OpeningHours({ className = '' }: { className?: string }) {
  const today = WEEKDAYS[new Date().getDay()];
  return (
    <dl className={`space-y-1 ${className}`}>
      {CLINIC.openingHours.map((slot) => {
        const isToday = rowCoversToday(slot.days, today);
        return (
          <div key={slot.days} className="flex justify-between gap-3">
            <dt className="font-medium text-slate-900">
              {slot.days}
              {isToday && (
                <span className="ml-2 inline-block rounded-full bg-teal-700 px-2 text-[0.8125rem] font-bold text-white align-middle">
                  Today
                </span>
              )}
            </dt>
            <dd className="shrink-0 whitespace-nowrap tabular-nums text-slate-700">{slot.hours}</dd>
          </div>
        );
      })}
    </dl>
  );
}
