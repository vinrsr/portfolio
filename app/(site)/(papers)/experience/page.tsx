import type { Metadata } from 'next';
import Image from 'next/image';
import { descriptions, intros, jobs, labels, type Job } from '@/content/site';
import { PageTitle } from '@/components/PageTitle';
import { Points } from '@/components/Points';
import { Sheet } from '@/components/Sheet';
import { CornerTapes, SmallTape } from '@/components/Tape';
import { Toggle } from '@/components/Toggle';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Experience',
  description: descriptions.experience,
  alternates: { canonical: '/experience' },
};

// The progress line bends, and the logos lean and are taped a little differently for each company.
const bends = [7.9, 5.1, 4.9, 4.2, 4];
const leans = [-2, 2.4, -1.8, 1.6, -2.6, 2];
const tapes: [at: number, tilt: number][] = [[46, -5], [54, 4], [44, -3], [57, 5], [50, -7], [45, 3]];

export default function ExperiencePage() {
  return (
    <>
      <section data-ink="pen" className={styles.paper}>
        <Sheet tone="cream" edge="experience" below={{ edge: 'experienceBelow', tilt: 0.75 }} lines="page" />
        <CornerTapes
          left={[3, -38, 0.8]}
          right={[97, 42, 0.72]}
          bottom={[
            [3, 44, 0.74],
            [97, -36, 0.84],
          ]}
        />
        <PageTitle
          title="experienceExperience"
          intro={intros.experience}
          doodle="briefcase"
          doodleSize={92}
          className={styles.title}
        />
        <ol>
          {jobs.map((job, i) => (
            <JobEntry key={job.company} job={job} index={i} />
          ))}
        </ol>
      </section>
    </>
  );
}

/** The logo as a small print with a white border, held by one piece of tape. */
function Logo({ job, index }: { job: Job; index: number }) {
  const [width, height] = job.logoPaper ?? [112, 112];
  const size = 112 * (job.logoZoom ?? 1);
  const [at, tilt] = tapes[index % tapes.length];
  return (
    <span className={styles.logo} style={{ width, height }}>
      <span className={styles.print} style={{ transform: `rotate(${leans[index % leans.length]}deg)` }}>
        <span className={styles.picture}>
          <Image src={job.logo} alt="" width={200} height={200} quality={90} style={{ width: size, height: size }} />
        </span>
      </span>
      <SmallTape at={at} tilt={tilt} />
    </span>
  );
}

function JobEntry({ job, index }: { job: Job; index: number }) {
  const isLast = index === jobs.length - 1;
  return (
    <li className={styles.job}>
      {!isLast && (
        <svg
          aria-hidden="true"
          className={styles.line}
          width="12"
          height="100%"
          viewBox="0 0 12 100"
          preserveAspectRatio="none"
          fill="none"
          stroke="#1F5FA8"
          strokeWidth="3"
        >
          <path vectorEffect="non-scaling-stroke" d={`M6 0 Q${bends[index % bends.length]} 30 6 55 T6 100`} />
        </svg>
      )}
      <span aria-hidden="true" className={styles.dot} />
      <Logo job={job} index={index} />
      <div className={`${styles.who} reveal`}>
        <h2>{job.company}</h2>
        <span className={styles.when}>{job.when}</span>
        <p className={styles.role}>{job.role}</p>
      </div>
      <div className={`${styles.text} reveal`}>
        {job.intro && <p className={styles.intro}>{job.intro}</p>}
        {job.points.length > 0 && <Points points={job.points} />}
        {job.rest && (
          <details className={styles.everything}>
            <Toggle open={labels.openRest} close={labels.closeRest} />
            <Points points={job.rest} />
          </details>
        )}
        {job.everything && (
          <details className={styles.everything}>
            <Toggle open={labels.openEverything} close={labels.closeEverything} />
            {job.everything.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <Points points={group.items} />
              </div>
            ))}
          </details>
        )}
      </div>
    </li>
  );
}
