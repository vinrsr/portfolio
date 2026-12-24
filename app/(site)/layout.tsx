import { Board } from '@/components/Board';
import { Chalk } from '@/components/Chalk';
import { Light } from '@/components/Light';
import { Logo } from '@/components/Logo';
import { Notes } from '@/components/Notes';
import styles from './layout.module.css';

/** The board, the logo, the notes and the light. They stay in place between pages. The home page has no notes. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Board className={styles.desk}>
        <div className={styles.board}>
          <header className={styles.logo}>
            <Logo />
          </header>
          <Notes />
          {children}
        </div>
      </Board>
      <Light />
      <Chalk />
    </>
  );
}
