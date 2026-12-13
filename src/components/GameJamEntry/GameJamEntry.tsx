import { ExternalLinkIcon } from "lucide-react";
import type { ReactNode } from "react";

type GameJamEntryProps = {
  title: string;
  gameJamName: string;
  gameJamLink?: string;
  playLink: string;
  playLinkScreenReaderCallout: string;
  thumbnail: string;
  thumbnailAlt?: string;
  children?: ReactNode;
};

export const GameJamEntry = ({
  title,
  gameJamName,
  gameJamLink,
  playLink,
  playLinkScreenReaderCallout,
  thumbnail,
  thumbnailAlt = "",
  children,
}: GameJamEntryProps) => {
  return (
    <section className="grid grid-cols-2 items-center gap-6 sm:gap-12 sm:py-16 py-6">
      <div className="col-span-2 sm:col-span-1 sm:-order-1 order-1 ">
        <img src={thumbnail} alt={thumbnailAlt} />
      </div>
      <div className="col-span-2 sm:col-span-1 space-y-3">
        <header className="py-3 space-y-1.5 sm:space-y-3 text-center sm:text-left">
          <h4 className="text-xl sm:text-2xl font-semibold"> {title}</h4>
          <p className="text-lg text-slate-600 font-semibold">
            {gameJamLink ? (
              <>
                <a href={gameJamLink} target="_blank">
                  {gameJamName}
                </a>
              </>
            ) : (
              <>{gameJamName}</>
            )}
          </p>
          <p className="text-slate-600 font-semibold">
            <a
              href={playLink}
              target="_blank"
              className="flex gap-2 w-full justify-center sm:justify-start items-center"
            >
              <span>Give it a try</span>
              <span className="sr-only">{playLinkScreenReaderCallout}</span>
              <ExternalLinkIcon className="h-5 w-5" />
            </a>
          </p>
        </header>
        {children}
      </div>
    </section>
  );
};
