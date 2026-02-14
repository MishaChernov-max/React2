import "./character.css";
import type { TCharacter } from "./types";

interface Props {
  character: TCharacter;
  onClick: (character: TCharacter) => void;
}

export function Character({ character, onClick }: Props) {
  return (
    <div className="character-content" onClick={() => onClick(character)}>
      <img
        className="character-logo"
        src={character.image}
        alt="character-img"
      />
      <span className="character-name">{character.name}</span>
    </div>
  );
}
