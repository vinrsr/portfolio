import styles from './layout.module.css';

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return <main className={styles.main}>{children}</main>;
}
