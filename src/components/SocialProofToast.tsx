import { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';

const countries = [
  'United Kingdom',
  'United States',
  'Australia',
  'Canada',
  'Netherlands',
  'Germany',
];

type Notification = {
  country: string;
};

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function selectCountry(previousCountry: string | null): string {
  const availableCountries = countries.filter((country) => country !== previousCountry);
  return availableCountries[Math.floor(Math.random() * availableCountries.length)];
}

export default function SocialProofToast() {
  const [notification, setNotification] = useState<Notification>({ country: '' });
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const previousCountry = useRef<string | null>(null);
  const dismissRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let cancelled = false;
    let nextTimer: number | undefined;
    let hideTimer: number | undefined;
    let removeTimer: number | undefined;

    const clearTimer = (timer: number | undefined): void => {
      if (timer !== undefined) window.clearTimeout(timer);
    };

    function scheduleNext(): void {
      nextTimer = window.setTimeout(showNotification, randomBetween(20000, 35000));
    }

    function dismissNotification(): void {
      clearTimer(hideTimer);
      hideTimer = undefined;
      setVisible(false);
      clearTimer(removeTimer);
      removeTimer = window.setTimeout(() => setMounted(false), 450);
      scheduleNext();
    }

    function showNotification(): void {
      const country = selectCountry(previousCountry.current);
      previousCountry.current = country;
      setNotification({ country });
      setMounted(true);
      window.requestAnimationFrame(() => {
        if (!cancelled) setVisible(true);
      });
      hideTimer = window.setTimeout(dismissNotification, 5000);
    }

    dismissRef.current = dismissNotification;
    nextTimer = window.setTimeout(showNotification, randomBetween(6000, 8000));

    return () => {
      cancelled = true;
      clearTimer(nextTimer);
      clearTimer(hideTimer);
      clearTimer(removeTimer);
      dismissRef.current = () => undefined;
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`pointer-events-auto fixed left-4 top-[72px] z-[70] w-[calc(100%-2rem)] max-w-[20rem] transition-opacity duration-[450ms] ease-out md:left-6 md:top-[84px] md:max-w-xs ${visible ? 'opacity-100' : 'opacity-0'}`}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-black/90 px-4 py-3.5 pr-10 shadow-2xl md:px-3.5 md:py-3 md:pr-9">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ff1493]/30 bg-[#ff1493]/10 md:h-8 md:w-8">
          <MapPin className="h-[1.125rem] w-[1.125rem] shrink-0 text-[#ffb6c1] md:h-4 md:w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.75rem] font-bold uppercase tracking-wide text-white md:text-[0.7rem]">New Application Submitted</p>
          <p className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-white/55 md:text-xs">
            <span className="truncate">From {notification.country}</span>
            <span className="text-white/30">·</span>
            <span className="shrink-0">Just now</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => dismissRef.current()}
          className="absolute right-2 top-2 rounded-full p-1 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close notification"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
