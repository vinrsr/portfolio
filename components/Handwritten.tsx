import { handwriting } from './art/handwriting';

type Props = {
  name: keyof typeof handwriting;
  /** Shrink with a narrow column. */
  fluid?: boolean;
  /** The words are already next to the drawing. */
  silent?: boolean;
  className?: string;
};

/** A handwritten title: the drawing for the eye, the real words for screen readers and search engines. */
export function Handwritten({ name, fluid, silent, className }: Props) {
  const { text, width, height, viewBox, d } = handwriting[name];
  return (
    <>
      {!silent && <span className="sr-only">{text}</span>}
      <svg
        aria-hidden="true"
        className={className}
        width={width}
        height={height}
        viewBox={viewBox}
        style={{ display: 'block', overflow: 'visible', ...(fluid && { maxWidth: '100%', height: 'auto' }) }}
      >
        <path d={d} fill="currentColor" />
      </svg>
    </>
  );
}
