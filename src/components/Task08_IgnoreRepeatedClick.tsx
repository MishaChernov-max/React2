import { useState } from "react";

export function Task08_IgnoreRepeatedClick() {
  const [isFirstClick, setIsFirstClick] = useState(false);
  const handleClick = () => {
    setIsFirstClick(true);
    console.log("Клик обработан");
  };

  return (
    <button onClick={handleClick} disabled={isFirstClick}>
      Нажми меня
    </button>
  );
}
