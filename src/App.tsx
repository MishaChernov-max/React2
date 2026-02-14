import { useState } from "react";
import "./App.css";
import { Characters } from "./components/Character/Characters";
import type { TCharacter } from "./components/Character/types";
import { Header } from "./components/Header/Header";
import { usePagination } from "./hooks/usePagination";

function App() {
  const [characterInfo, setCharacterInfo] = useState<TCharacter | null>(null);
  const [value, setValue] = useState<string>("");

  const { data, quantity, currentPage, isLoading, error, setCurrentPage } =
    usePagination(value);

  const onChange = (value: string) => {
    setValue(value);
    setCharacterInfo(null);
  };

  const handleClickPrev = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleClickNext = () => {
    setCurrentPage((prev) => Math.min(quantity, prev + 1));
  };

  if (isLoading) {
    return <div>Идет загрузка...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!data || data.length === 0) {
    return <div>Персонажей нету</div>;
  }

  return (
    <>
      <Header
        value={value}
        onChange={onChange}
        handleClickNext={handleClickNext}
        handleClickPrev={handleClickPrev}
        currentPage={currentPage}
        total={quantity}
      />
      <Characters
        characters={data}
        characterInfo={characterInfo}
        setCharacterInfo={setCharacterInfo}
      />
    </>
  );
}

export default App;
