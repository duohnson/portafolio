type ScreenshotAsset = { name: string; src: string };

export type ProjectWriteupProps = {
  screenshots: ScreenshotAsset[];
  onScreenshotOpen: (index: number) => void;
};

type ScreenshotProps = {
  name: string;
  alt: string;
  screenshots: ScreenshotAsset[];
  onOpen: (index: number) => void;
};

export function Screenshot({ name, alt, screenshots, onOpen }: ScreenshotProps) {
  const index = screenshots.findIndex((screenshot) => screenshot.name === name);
  const screenshot = screenshots[index];
  if (!screenshot) return null;

  return (
    <button
      className="inline-writeup-image"
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Enlarge screenshot: ${alt || screenshot.name}`}
    >
      <img src={screenshot.src} alt={alt} loading="lazy" />
      {alt && <span>{alt}</span>}
    </button>
  );
}

