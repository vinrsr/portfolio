import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { descriptions, intros, labels, projects, type Project } from '@/content/site';
import { Handwritten } from '@/components/Handwritten';
import { OutLink } from '@/components/OutLink';
import { OpenPhoto, Photo } from '@/components/Photo';
import { PageTitle } from '@/components/PageTitle';
import { Pin, type PinColor } from '@/components/Pin';
import { Points } from '@/components/Points';
import { Sheet } from '@/components/Sheet';
import { CornerTapes } from '@/components/Tape';
import type { handwriting } from '@/components/art/handwriting';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description: descriptions.projects,
  alternates: { canonical: '/projects' },
};

type Look = { title?: keyof typeof handwriting; pin: PinColor; pinAt: number; ink?: 'gold-pen' };

// Each name is a drawing of its own. `pinAt` is where the pin sits along the white top border, in percent. `ink`: a gold pen for dark pictures.
// The photo hangs from it: it leans to its heavier side and swings around the pin.
const looks: Record<string, Look> = {
  CekHarga: { title: 'projectsCekHarga', pin: 'red', pinAt: 57 },
  'Oh, This AI': { pin: 'blue', pinAt: 47 },
  WatchYourAPI: { title: 'projectsWatchYourAPI', pin: 'gold', pinAt: 61, ink: 'gold-pen' },
  Folia: { title: 'projectsFolia', pin: 'pink', pinAt: 46, ink: 'gold-pen' },
  ShortKing: { title: 'projectsShortKing', pin: 'blue', pinAt: 55 },
};
const plainLook: Look = { pin: 'gold', pinAt: 54 };

/** Degrees per percent that the pin is away from the middle. Real paper would lean much more, but this stays readable. */
const LEAN = 0.25;

export default function ProjectsPage() {
  return (
    <>
      <section data-ink="white-pen" className={styles.paper}>
        <Sheet tone="blueprint" edge="projects" below={{ edge: 'projectsBelow', tilt: 0.7 }} />
        <CornerTapes left={[10, 5, 0.8]} right={[86, -4, 1.2]} bottom={[[3, 38, 0.82], [97, -43, 0.74]]} />
        <PageTitle title="projectsProjects" intro={intros.projects} doodle="rocket" doodleSize={96} className={styles.title} />
        {projects.map((project, i) => (
          <ProjectEntry key={project.name} project={project} isFirst={i === 0} />
        ))}
      </section>
    </>
  );
}

function ProjectEntry({ project, isFirst }: { project: Project; isFirst: boolean }) {
  const look = looks[project.name] ?? plainLook;
  const photo = `photo-${project.name}`;
  // With the pin on the right, the left side is heavier and hangs lower.
  const lean = (50 - look.pinAt) * LEAN;
  return (
    <article className={`${styles.project} reveal`}>
      <figure
        data-ink={look.ink ?? 'pen'}
        data-swing="2.4"
        className={styles.photo}
        style={{ transform: `rotate(${lean}deg)`, '--pin-x': `${look.pinAt}%` } as CSSProperties}
      >
        <Pin color={look.pin} />
        <Photo
          id={photo}
          name={project.name}
          image={project.image}
          alt={project.imageAlt}
          demo={project.demo}
          sizes="(min-width: 1900px) 760px, (min-width: 1180px) 560px, (min-width: 761px) 44vw, calc(100vw - 108px)"
          priority={isFirst}
        />
      </figure>
      <div className={styles.text}>
        <h2>{look.title ? <Handwritten name={look.title} fluid /> : project.name}</h2>
        <p className={styles.line}>{project.line}</p>
        <p className={styles.body}>{project.text}</p>
        {project.result && (
          <div className={styles.result}>
            <p>{project.result.score}</p>
            <p>{project.result.text}</p>
          </div>
        )}
        {project.points.length > 0 && <Points points={project.points} className={styles.points} />}
        <p className={styles.used}>
          <b>{labels.used}</b> {project.used}
        </p>
        <p className={styles.links}>
          {project.demo && <OpenPhoto photo={photo}>{labels.watchDemo}</OpenPhoto>}
          {project.links.map((link) => (
            <OutLink key={link.href} href={link.href}>
              {link.label}
              <span className="sr-only">: {project.name}</span>
            </OutLink>
          ))}
        </p>
      </div>
    </article>
  );
}
