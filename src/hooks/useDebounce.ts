import { useEffect, useMemo, useRef } from "react";

type DebouncedFunction<F extends (...args: any[]) => void> = (
  ...args: Parameters<F>
) => void;

export const useDebounceSync = <F extends (...args: any[]) => void>(
  func: F,
  delay = 200,
): DebouncedFunction<F> => {
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const debouncedFunction = useMemo(
    () =>
      (...args: Parameters<F>) => {
        // Clear the previous timer if it exists
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }

        // Set a new timer
        timerRef.current = setTimeout(() => {
          func(...args);
        }, delay);
      },
    [func, delay],
  );

  // Cleanup the timeout on component unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return debouncedFunction;
};

type DebouncedFunctionAsync<F extends (...args: unknown[]) => unknown> = (
  ...args: Parameters<F>
) => void;

export const useDebounceAsync = <F extends (...args: unknown[]) => unknown>(
  func: F,
  delay = 200,
): DebouncedFunctionAsync<F> => {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const latestFuncRef = useRef<F>(func);

  // Update the latest function reference whenever 'func' changes.
  useEffect(() => {
    latestFuncRef.current = func;
  }, [func]);

  // Create the debounced function
  const debouncedFunction = (...args: Parameters<F>) => {
    // Clear the previous timer if it exists
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Set a new timer
    timerRef.current = setTimeout(async () => {
      await latestFuncRef.current(...args); // Await the async function if applicable
    }, delay);
  };

  // Cleanup the timeout on component unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return debouncedFunction;
};
