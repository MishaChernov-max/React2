import { useRef } from "react";

export function Task01_FocusInput() {
  const bottomRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    bottomRef?.current?.focus();
  };
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input placeholder="Поле ввода" ref={bottomRef} />
      <button onClick={handleClick}>Сфокусироваться на поле</button>
    </div>
  );
}
