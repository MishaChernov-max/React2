import { useEffect, useState } from "react";

export function Timer() {
  const [count, setCount] = useState(0);
  const [stop, setStop] = useState(false);
  useEffect(() => {
    if (stop) return;
    const timeout = setTimeout(() => setCount((count) => count + 1), 1000);
    return () => {
      clearTimeout(timeout);
    };
  }, [count, stop]);
  return (
    <>
      <div>Timer:{count}</div>
      <button onClick={() => setStop(true)}>Стоп</button>
      <button onClick={() => setStop(false)}>Старт</button>
      <button
        onClick={() => {
          setStop(true);
          setCount(0);
        }}
      >
        Очистить
      </button>
    </>
  );
}
