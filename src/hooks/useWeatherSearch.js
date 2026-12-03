import { useEffect, useRef, useState } from 'react';
import { Subject, from, of } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  switchMap,
  tap,
  catchError,
} from 'rxjs/operators';
import { getWeatherBundle } from '../api/weatherApi';

const errorMessage = (err) => {
  const status = err?.response?.status;
  if (status === 404) return 'City not found. Check the spelling and try again.';
  if (status === 401) return 'Invalid API key. Check VITE_OWM_API_KEY in your .env file.';
  if (status === 429) return 'Too many requests. Please wait a minute.';
  return 'Could not load weather data. Check your connection.';
};

/**
 * Search stream built with RxJS:
 * every search term is pushed into a Subject, debounced, de-duplicated,
 * and switchMap cancels older requests so only the latest city is shown.
 */
export default function useWeatherSearch(initialCity) {
  const search$ = useRef(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const subject = new Subject();
    search$.current = subject;

    const subscription = subject
      .pipe(
        map((term) => term.trim()),
        filter((term) => term.length > 1),
        debounceTime(500),
        distinctUntilChanged((a, b) => a.toLowerCase() === b.toLowerCase()),
        tap(() => {
          setLoading(true);
          setError('');
        }),
        switchMap((city) =>
          from(getWeatherBundle(city)).pipe(
            map((bundle) => ({ ok: true, bundle })),
            catchError((err) => of({ ok: false, message: errorMessage(err) }))
          )
        )
      )
      .subscribe((result) => {
        setLoading(false);
        if (result.ok) setData(result.bundle);
        else setError(result.message);
      });

    // load a default city on mount
    subject.next(initialCity);

    // cleanup on unmount (lifecycle)
    return () => subscription.unsubscribe();
  }, [initialCity]);

  const search = (city) => search$.current?.next(city);

  return { data, loading, error, search };
}
