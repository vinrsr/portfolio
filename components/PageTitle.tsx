import type { handwriting } from './art/handwriting';
import { Doodle, type DoodleName } from './art/Doodle';
import { Handwritten } from './Handwritten';
import styles from './PageTitle.module.css';

type Props = {
  title: keyof typeof handwriting;
  intro: string;
  doodle: DoodleName;
  doodleSize: number;
  className?: string;
};

export function PageTitle({ title, intro, doodle, doodleSize, className = '' }: Props) {
  return (
    <div className={`${styles.row} ${className}`}>
      <div className={styles.words}>
        <h1>
          <Handwritten name={title} fluid />
        </h1>
        <p className={styles.intro}>{intro}</p>
      </div>
      <Doodle name={doodle} size={doodleSize} className={styles.doodle} />
    </div>
  );
}
