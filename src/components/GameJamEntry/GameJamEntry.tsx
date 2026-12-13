import { ExternalLinkIcon } from "lucide-react";
import type { ReactNode } from "react";

type GameJamEntryProps = {
  title: string;
  gameJamName: string;
  gameJamLink?: string;
  playLink: string;
  playLinkScreenReaderCallout: string;
  thumbnail: string;
  children?: ReactNode;
};

export const GameJamEntry = ({
  title,
  gameJamName,
  gameJamLink,
  playLink,
  playLinkScreenReaderCallout,
  thumbnail,
  children,
}: GameJamEntryProps) => {
  return (
    <section>
      <img src={thumbnail} alt="" />
      <header>
        <h4>{title}</h4>
        <p>
          {gameJamLink ? (
            <>
              <a href={gameJamLink} target="_blank">
                {gameJamName}
              </a>
            </>
          ) : (
            <>{gameJamName}</>
          )}{" "}
          <a href={playLink} target="_blank">
            <span className="sr-only">{playLinkScreenReaderCallout}</span>
            <ExternalLinkIcon />
          </a>
        </p>
      </header>
      {children}
    </section>
  );
};
