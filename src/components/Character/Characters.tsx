import "./character.css";
import { Character } from "./Character";
import type { TCharacter } from "./types";

interface Props {
  characters: TCharacter[];
  characterInfo: TCharacter | null;
  setCharacterInfo: (character: TCharacter) => void;
}

export function Characters({
  characters,
  characterInfo,
  setCharacterInfo,
}: Props) {
  const onClick = (character: TCharacter) => setCharacterInfo(character);
  return (
    <div className="characters">
      {characters.map((character) => (
        <Character character={character} key={character.id} onClick={onClick} />
      ))}
      {characterInfo && (
        <div className="character-detail">
          <img
            className="character-detail-logo"
            src={characterInfo?.image}
            alt={characterInfo?.name}
          />
          <h2>{characterInfo?.name}</h2>

          <ul className="info-list">
            <li>
              <strong>ID:</strong> {characterInfo?.id}
            </li>
            <li>
              <strong>Status:</strong> {characterInfo?.status}
            </li>
            <li>
              <strong>Species:</strong> {characterInfo?.species}
            </li>
            <li>
              <strong>Gender:</strong> {characterInfo?.gender}
            </li>

            {characterInfo?.type && (
              <li>
                <strong>Type:</strong> {characterInfo?.type}
              </li>
            )}

            <li>
              <strong>Origin:</strong> {characterInfo?.origin.name}
            </li>
            <li>
              <strong>Last Location:</strong> {characterInfo?.location.name}
            </li>

            <li>
              <strong>Episodes:</strong> {characterInfo?.episode.length}
            </li>

            <li>
              <strong>Created:</strong>
              {new Date(characterInfo?.created as string).toLocaleDateString()}
            </li>
            <li>
              <a href={characterInfo?.url} target="_blank" rel="noreferrer">
                API Link
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
