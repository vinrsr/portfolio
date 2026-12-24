'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image, { type StaticImageData } from 'next/image';
import { labels } from '@/content/site';
import styles from './Photo.module.css';

type Props = {
  /** For OpenPhoto. */
  id: string;
  name: string;
  image: StaticImageData;
  alt: string;
  /** An animated picture that plays in the popup. With reduced motion, the popup shows the still picture. */
  demo?: StaticImageData;
  sizes: string;
  priority?: boolean;
};

/** A picture that opens bigger in a popup when it's clicked. */
export function Photo({ id, name, image, alt, demo, sizes, priority }: Props) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  const { width, height } = demo ?? image;
  const still = (
    <Image src={image} alt={alt} sizes="(min-width: 1500px) 1400px, 94vw" quality={90} loading="eager" />
  );
  return (
    <>
      <button id={id} type="button" className={styles.open} onClick={() => setOpen(true)}>
        <span className="sr-only">{labels.openPicture}: </span>
        <Image src={image} alt={alt} sizes={sizes} quality={85} priority={priority} />
      </button>
      {open &&
        // Outside the board, so its scale and tilt don't change the popup.
        createPortal(
          <dialog
            ref={dialog}
            aria-label={name}
            className={styles.popup}
            onClose={() => setOpen(false)}
            onClick={() => dialog.current?.close()}
          >
            <div className={styles.big} style={{ aspectRatio: `${width} / ${height}`, '--ratio': width / height } as CSSProperties}>
              {demo ? (
                <picture>
                  <source srcSet={demo.src} media="(prefers-reduced-motion: no-preference)" />
                  <img src={image.src} alt={alt} width={width} height={height} />
                </picture>
              ) : (
                still
              )}
              <button type="button" className={styles.close} aria-label={labels.closePicture}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
                  <path d="M4 4.5 Q10 10 18 18 M18 3.5 Q11 11 4 18" />
                </svg>
              </button>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}

/** Words that open the popup of a Photo. */
export function OpenPhoto({ photo, children }: { photo: string; children: ReactNode }) {
  return (
    <button type="button" className={`link ${styles.words}`} onClick={() => document.getElementById(photo)?.click()}>
      {children}
    </button>
  );
}
