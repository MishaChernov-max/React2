import "./Header.css";

interface Props {
  value: string;
  onChange: (value: string) => void;
  handleClickPrev: () => void;
  handleClickNext: () => void;
  currentPage: number;
  total: number;
}

export function Header({
  value,
  onChange,
  handleClickPrev,
  handleClickNext,
  currentPage,
  total,
}: Props) {
  return (
    <header>
      <h1>Поиск Rick & Morty</h1>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="search"
      />
      <div className="btn-bar">
        <button onClick={handleClickPrev}>Назад</button>
        <span>
          Страница {currentPage} из {total}
        </span>
        <button onClick={handleClickNext}>Вперед</button>
      </div>
    </header>
  );
}
