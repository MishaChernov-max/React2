import type { Dispatch, SetStateAction } from "react";

export type UseBooleanReturn = [
  boolean,
  {
    toggle: () => void;
    setTrue: () => void;
    setFalse: () => void;
    setValue: Dispatch<SetStateAction<boolean>>;
  },
];
