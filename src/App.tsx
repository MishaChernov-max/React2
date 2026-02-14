import "./App.css";
import { useBoolean } from "./hooks/useBoolean";

function App() {
  const [value, { toggle, setTrue, setFalse, setValue }] = useBoolean(false);
  return (
    <>
      <p>Состояние: {value ? "Включено" : "Выключено"}</p>
      <button onClick={toggle}>Перключатель</button>
      <button onClick={setFalse}>Выключить</button>
      <button onClick={setTrue}>Включить</button>
    </>
  );
}

export default App;
