import { useEffect, useRef, type EffectCallback } from "react";

export default function useEffectOnce(callBack: EffectCallback) {
  const flagRef = useRef(false);
  const destroyRef = useRef<void | (() => void)>(null);
  useEffect(() => {
    if (!flagRef?.current) {
      flagRef.current = true;
      destroyRef.current = callBack();
    }
    return () => {
      if (typeof destroyRef?.current === "function") {
        destroyRef?.current();
      }
    };
  }, []);
}
