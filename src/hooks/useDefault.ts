import { useState } from "react";

export function useDefault<T>(defaultUser: T, initialUser: T) {
  const [user, setUser] = useState<T | null>(initialUser);
  const actualValue = user ?? defaultUser;
  return [actualValue, setUser] as const;
}
