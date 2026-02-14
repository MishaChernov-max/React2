import { useMemo, useState, type Dispatch, type SetStateAction } from "react";

type UseBooleanReturn = [
  boolean,
  {
    toggle: () => void;
    setTrue: () => void;
    setFalse: () => void;
    setValue: Dispatch<SetStateAction<boolean>>;
  },
];

export function useBoolean(initialValue: boolean = false): UseBooleanReturn {
  const [value, setValue] = useState(initialValue);
  const actions = useMemo(() => {
    return {
      toggle: () => setValue((v) => !v),
      setTrue: () => setValue(true),
      setFalse: () => setValue(false),
      setValue,
    };
  }, []);
  return [value, actions];
}
