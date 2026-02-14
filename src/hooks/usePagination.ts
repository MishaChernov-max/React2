import { useEffect, useState } from "react";
import type { TCharacter } from "../components/Character/types";
import { getCharacters } from "../components/Character/getCharacters";
import axios from "axios";

export function usePagination(value: string) {
  const [data, setData] = useState<TCharacter[]>([]);
  const [quantity, setQuantity] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchData(signal?: AbortSignal) {
    try {
      setError("");
      setIsLoading(true);
      const result = await getCharacters(currentPage, value, signal);
      setData(result?.data?.results);
      setQuantity(result?.data?.info?.pages || 0);
    } catch (e: any) {
      if (axios.isCancel(e)) {
        return;
      }
      if (e.response && e.response.status === 404) {
        setError("Нет результатов");
        setData([]);
      } else {
        const errorMessage = e instanceof Error ? e.message : String(e);
        setError(errorMessage);
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(fetchData, 300, controller.signal);
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [currentPage, value]);

  useEffect(() => {
    setCurrentPage(1);
  }, [value]);

  return { data, quantity, currentPage, isLoading, error, setCurrentPage };
}
