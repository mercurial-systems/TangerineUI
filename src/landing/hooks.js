import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/**
 * Returns [ref, near, visible]. `near` latches true once the element comes
 * within 500px of the viewport; `visible` tracks its current intersection.
 */
export function useNearView(options) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? "0px";
  // A string key keeps inline option objects from recreating the observer.
  const thresholdKey = [options?.threshold ?? 0].flat().join(",");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (records) => {
        if (records.some((record) => record.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (records) => setVisible(records[records.length - 1].isIntersecting),
      { root, rootMargin, threshold: thresholdKey.split(",").map(Number) },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [root, rootMargin, thresholdKey]);

  return [ref, near, visible];
}

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(notify) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const readReduced = () => window.matchMedia(REDUCED).matches;

/** Live value of the reduced-motion preference, correct on first render. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, readReduced, () => false);
}

/**
 * Returns [status, copy]. `status` is "", "copied" or "failed" and resets
 * after 1800ms. `copy(text)` resolves to whether the write succeeded.
 */
export function useCopy() {
  const [status, setStatus] = useState("");
  const timer = useRef(0);
  const latest = useRef(0);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(async (text) => {
    const call = ++latest.current;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // A missing or blocked clipboard is reported through status.
    }
    if (mounted.current && call === latest.current) {
      clearTimeout(timer.current);
      setStatus(ok ? "copied" : "failed");
      timer.current = setTimeout(() => setStatus(""), 1800);
    }
    return ok;
  }, []);

  return [status, copy];
}
