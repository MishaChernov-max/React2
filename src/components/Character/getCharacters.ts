import axios from "axios";

export async function getCharacters(
  page?: number,
  name?: string,
  signal?: AbortSignal,
) {
  return await axios.get("https://rickandmortyapi.com/api/character", {
    params: {
      page,
      name,
      signal,
    },
  });
}
