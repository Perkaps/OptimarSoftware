import { useEffect, useRef } from 'react';
export default function usePolling(fn, ms) {
  const f = useRef(fn); f.current = fn;
  useEffect(() => { f.current(); const i = setInterval(() => f.current(), ms); return () => clearInterval(i); }, [ms]);
}
