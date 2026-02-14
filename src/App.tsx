import { useState } from "react";
import "./App.css";
import { usePrevious } from "./components/usePrevious";

function App() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious<number>(count);

  return (
    <div>
      <p>current: {count}</p>
      <p>previous: {previousCount}</p>
      <button onClick={() => setCount((count) => count + 1)}>Increase</button>
      <button onClick={() => setCount((count) => count - 1)}>Decrease</button>
    </div>
  );
}

export default App;
