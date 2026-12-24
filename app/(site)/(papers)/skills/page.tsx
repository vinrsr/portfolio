import type { Metadata } from 'next';
import { aiSteps, descriptions, intros, skills, tools } from '@/content/site';
import { Handwritten } from '@/components/Handwritten';
import { PageTitle } from '@/components/PageTitle';
import { Sheet } from '@/components/Sheet';
import { CornerTapes } from '@/components/Tape';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Skills',
  description: descriptions.skills,
  alternates: { canonical: '/skills' },
};

export default function SkillsPage() {
  return (
    <>
      <section data-ink="pen" className={styles.skills}>
        <Sheet tone="white" edge="skills" below={{ edge: 'skillsBelow', tilt: -0.9 }} lines="page" margin />
        <CornerTapes left={[11, -7, 0.85]} right={[80, 2, 1.25]} />
        <PageTitle
          title="skillsSkills"
          intro={intros.skills}
          doodle="toolbox"
          doodleSize={92}
          className={styles.title}
        />
        <ol>
          {skills.map((skill, i) => (
            <li key={skill.title} className="reveal">
              <span className={styles.number}>{i + 1}.</span>
              <div>
                <h2>{skill.title}</h2>
                <p>{skill.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section data-ink="pen" className={styles.how}>
        <Sheet tone="cream" edge="skillsHow" />
        <CornerTapes left={[19, 3, 1.15]} right={[93, 82, 0.58]} />
        <h2>
          <Handwritten name="skillsHowIWorkWithAI" fluid />
        </h2>
        <ol>
          {aiSteps.map((step, i) => (
            <li key={step.title} className="reveal">
              {i > 0 && (
                <svg
                  aria-hidden="true"
                  className={styles.arrow}
                  width="28"
                  height="17"
                  viewBox="0 0 34 20"
                  fill="none"
                  stroke="#1F5FA8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 11 Q16 7 31 10 M23 3 Q27 7 32 10 Q26 13 23 17" />
                </svg>
              )}
              <h3>
                <span>{i + 1}.</span> {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-ink="white-pen" className={styles.tools}>
        <Sheet tone="blueprint" edge="skillsTools" />
        <CornerTapes
          left={[3, -39, 0.72]}
          right={[97, 36, 0.82]}
          bottom={[
            [3, 35, 0.8],
            [97, -42, 0.72],
          ]}
        />
        <h2>
          <Handwritten name="skillsTheToolsIUse" fluid />
        </h2>
        <div className={styles.groups}>
          {tools.map((group) => (
            <div key={group.title} className="reveal">
              <h3>{group.title}</h3>
              <p>{group.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
