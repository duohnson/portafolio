import type { ComponentProps } from 'react';
import ReactMarkdown from 'react-markdown';

export type ScreenshotAsset = { name: string; src: string };

export type ProjectWriteupProps = {
  screenshots: ScreenshotAsset[];
  onScreenshotOpen: (index: number) => void;
};

type ProjectWriteupViewProps = ProjectWriteupProps & { content: string };

function imageName(src: string) {
  return decodeURIComponent(src.split('/').pop()?.split(/[?#]/, 1)[0] ?? '');
}

export default function ProjectWriteup({
  content,
  screenshots,
  onScreenshotOpen,
}: ProjectWriteupViewProps) {
  return (
    <ReactMarkdown
      components={{
        img: ({ src, alt = '', ...props }: ComponentProps<'img'>) => {
          const screenshotIndex = screenshots.findIndex(
            (screenshot) => screenshot.name === imageName(src ?? ''),
          );

          if (screenshotIndex < 0) {
            return <img src={src} alt={alt} loading="lazy" {...props} />;
          }

          const screenshot = screenshots[screenshotIndex];
          return (
            <button
              className="inline-writeup-image"
              type="button"
              onClick={() => onScreenshotOpen(screenshotIndex)}
              aria-label={`Enlarge screenshot: ${alt || screenshot.name}`}
            >
              <img src={screenshot.src} alt={alt} loading="lazy" />
              {alt && <span>{alt}</span>}
            </button>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
