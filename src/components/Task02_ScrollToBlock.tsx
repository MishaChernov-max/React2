import { useRef } from "react";

export function Task02_ScrollToBlock() {
  const bottomRef = useRef<HTMLDivElement>(null);
  const handleClick = () => {
    bottomRef?.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <button onClick={handleClick}>Прокрутить к цели</button>

      <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

      <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

      <div style={{ padding: 24, border: "2px solid black" }} ref={bottomRef}>
        Цель
      </div>
    </div>
  );
}
