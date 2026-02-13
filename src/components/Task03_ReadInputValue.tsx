import { useRef } from "react";

export function Task03_ReadInputValue() {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    console.log("Значение:" + inputRef?.current?.value);
  };
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input placeholder="Введи текст" ref={inputRef} />
      <button onClick={handleClick}>Считать значение</button>
    </div>
  );
}
