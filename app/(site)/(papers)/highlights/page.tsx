import type { ComponentProps } from 'react';
import type { Metadata } from 'next';
import { descriptions, intros, labels, moreHighlights, stories, type Story } from '@/content/site';
import { PageTitle } from '@/components/PageTitle';
import { Sheet } from '@/components/Sheet';
import { CornerTapes } from '@/components/Tape';
import { Toggle } from '@/components/Toggle';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Highlights',
  description: descriptions.highlights,
  alternates: { canonical: '/highlights' },
};

// Hand-drawn details: how each note on the left leans, the lines between stories, and the tilt of the short ones.
const LINE_A = 'M1.8 4.3 Q60.5 4.3 89.8 5.4 Q119.2 6.5 148.5 6.4 Q177.8 6.3 207.2 7.5 Q236.5 8.7 265.9 8.4 L295.2 8.0';
const LINE_B = 'M1.8 3.6 Q61.4 3.1 91.2 5.9 Q121.0 8.6 150.8 7.0 Q180.6 5.4 210.4 4.8 Q240.1 4.2 269.9 4.6 L299.7 5.0';
const lines = [
  'M1.2 3.1 Q60.6 3.7 90.4 4.5 Q120.1 5.4 149.9 6.2 Q179.6 7.1 209.3 5.5 Q239.1 3.8 268.8 3.8 L298.5 3.7',
  'M2.1 3.9 Q61.6 7.4 91.4 7.2 Q121.2 7.0 151.0 5.4 Q180.8 3.8 210.6 5.0 Q240.4 6.2 270.2 6.0 L300.0 5.7',
  LINE_B,
  LINE_B,
  LINE_A,
];
const leans = [-2, 1.5, -1.5, -1.5, 2];

// One paper per company, each torn, taped and tilted differently.
const papers: { edge: string; tilt: number; tapes: ComponentProps<typeof CornerTapes> }[] = [
  { edge: 'highlightsMore', tilt: -0.7, tapes: { left: [14, -6, 0.95], right: [88, 5, 0.8] } },
  { edge: 'skillsHow', tilt: 0.5, tapes: { left: [4, -40, 0.8], right: [94, 38, 0.76] } },
  { edge: 'skillsTools', tilt: -0.35, tapes: { left: [20, 4, 0.8], right: [82, -7, 1.05] } },
];

export default function HighlightsPage() {
  return (
    <>
      <section data-ink="pen" className={styles.paper}>
        <Sheet tone="white" edge="highlights" below={{ edge: 'highlightsBelow', tilt: 0.8 }} />
        <CornerTapes
          left={[3, -41, 0.75]}
          right={[83, 3, 0.8]}
          bottom={[
            [14, -4, 0.85],
            [97, -39, 0.78],
          ]}
        />
        <PageTitle
          title="highlightsHighlights"
          intro={intros.highlights}
          doodle="medal"
          doodleSize={108}
          className={styles.title}
        />
        {stories.map((story, i) => (
          <StoryEntry key={story.title} story={story} index={i} />
        ))}
      </section>

      <section className={styles.more}>
        <h2>{labels.moreHighlights}</h2>
        <div className={styles.companies}>
          {moreHighlights.map(({ company, items }, i) => {
            const { edge, tilt, tapes } = papers[i % papers.length];
            return (
              <div key={company} data-ink="pen" className={styles.company} style={{ transform: `rotate(${tilt}deg)` }}>
                <Sheet tone="cream" edge={edge} lines="list" />
                <CornerTapes {...tapes} />
                <h3>{company}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item.title} className="reveal">
                      <b>{item.title}</b>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

function StoryEntry({ story, index }: { story: Story; index: number }) {
  return (
    <article className={`${styles.story} reveal`}>
      <svg
        aria-hidden="true"
        className={styles.line}
        viewBox="0 0 300 12"
        preserveAspectRatio="none"
        fill="none"
        stroke="#1F5FA8"
        strokeWidth="2.3"
        strokeLinecap="round"
      >
        <path d={lines[index % lines.length]} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={styles.result} style={{ transform: `rotate(${leans[index % leans.length]}deg)` }}>
        {story.from && (
          <>
            <span className={styles.from}>{story.from}</span>
            <svg
              aria-hidden="true"
              width="34"
              height="36"
              viewBox="0 0 34 36"
              fill="none"
              stroke="#1F5FA8"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 3 Q19 16 16 31 M7 22 Q12 27 16 32 Q20 26 26 21" />
            </svg>
          </>
        )}
        <span className={styles.to}>{story.to}</span>
      </div>
      <div className={styles.text}>
        <h2>{story.title}</h2>
        <p className={styles.where}>{story.where}</p>
        <p className={styles.body}>{story.summary}</p>
        {story.ticks && (
          <ul className={styles.ticks}>
            {story.ticks.map((tick) => (
              <li key={tick.label}>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="18"
                  viewBox="0 0 20 18"
                  fill="none"
                  stroke="#1F5FA8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 10 Q5 12 7.5 15.5 Q11 8 18 2.5" />
                </svg>
                <span>
                  <b>{tick.label}:</b> {tick.text}
                </span>
              </li>
            ))}
          </ul>
        )}
        <details>
          <Toggle open={labels.openStory} close={labels.closeStory} />
          {story.story.map((part) => (
            <p key={part.label} className={styles.body}>
              <b>{part.label}</b> {part.text}
            </p>
          ))}
        </details>
      </div>
    </article>
  );
}
