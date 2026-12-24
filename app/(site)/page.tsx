import type { ReactNode } from 'react';
import Link from 'next/link';
import { home, intros, jobs, labels, profile, projects, skills } from '@/content/site';
import { Handwritten } from '@/components/Handwritten';
import { Opening } from '@/components/Opening';
import { OutLink } from '@/components/OutLink';
import { Pin } from '@/components/Pin';
import { Doodle, type DoodleName } from '@/components/art/Doodle';
import edges from '@/components/art/edges.module.css';
import type { handwriting } from '@/components/art/handwriting';
import {
  chalkTitle,
  chalkTitleGaps,
  homeBlueprintGrid,
  homeCreamLines,
  homeCreamPaper,
  homeSkillsLines,
  homeSkillsPaper,
  homeSkillsPaperBack,
  underline,
  underlineGaps,
} from '@/components/art/paths';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.papers}>
      <Heading />
      <ExperiencePaper />
      <HighlightsPaper />
      <SkillsPaper />
      <ProjectsPaper />
      <ContactNote />
      <ResumePaper />
    </main>
  );
}

function Heading() {
  return (
    <section className={styles.heading}>
      <h1>
        <span className="sr-only">
          Hi, I’m {profile.name}. {profile.title}
        </span>
        <Handwritten name="homeHello" silent className={styles.hello} />
        <svg aria-hidden="true" viewBox="0 -128 795 167" className={styles.title}>
          <mask id="chalk-gaps" maskUnits="userSpaceOnUse" x="0" y="-128" width="795" height="167">
            <rect x="0" y="-128" width="795" height="167" fill="#fff" />
            <path d={chalkTitleGaps} fill="#000" />
          </mask>
          <path d={chalkTitle} fill="#FFFFFF" mask="url(#chalk-gaps)" />
        </svg>
      </h1>
      <svg aria-hidden="true" viewBox="0 0 710 36" className={styles.underline}>
        <mask id="underline-gaps" maskUnits="userSpaceOnUse" x="-5" y="-5" width="720" height="48">
          <rect x="-5" y="-5" width="720" height="48" fill="#fff" />
          <path d={underlineGaps} fill="#000" />
        </mask>
        <path d={underline} fill="#F7C552" mask="url(#underline-gaps)" />
      </svg>
      <p>{profile.line}</p>
    </section>
  );
}

function PaperTitle({ name, doodle, size }: { name: keyof typeof handwriting; doodle: DoodleName; size: number }) {
  return (
    <div className={styles.paperTitle}>
      <h2>
        <Handwritten name={name} />
      </h2>
      <Doodle name={doodle} size={size} />
    </div>
  );
}

function ExperiencePaper() {
  return (
    <Link href="/experience" data-ink="pen" data-swing="1.1" className={`${styles.paper} ${styles.experience}`}>
      <Opening />
      <span aria-hidden="true" className={styles.sheet}>
        <svg width="100%" height="100%" viewBox="0 0 262 408" preserveAspectRatio="none">
          <clipPath id="cream-edge">
            <path d={homeCreamPaper} />
          </clipPath>
          <path d={homeCreamPaper} fill="#F9F0D6" />
          <g clipPath="url(#cream-edge)" fill="none" stroke="#DCC996" strokeWidth="1.5">
            {homeCreamLines.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </svg>
      </span>
      <Pin color="red" />
      <PaperTitle name="homeExperience" doodle="briefcase" size={46} />
      <div className={styles.companies}>
        <svg
          aria-hidden="true"
          width="10"
          height="240"
          viewBox="0 0 10 240"
          fill="none"
          stroke="#1F5FA8"
          strokeWidth="2.8"
          strokeLinecap="round"
        >
          <path d="M5 0 Q3.4 60 5.4 120.0 T5 240" />
        </svg>
        <ul>
          {jobs.map((job) => (
            <li key={job.company}>
              <b>{job.company}</b>
              <span>{job.homeWhen}</span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function Result({ from, title, where, to }: { from: string; title: string; where: string; to: ReactNode }) {
  return (
    <div className={styles.result}>
      <p className={styles.change}>
        <span>{from}</span>
        <svg
          aria-hidden="true"
          width="30"
          height="20"
          viewBox="0 0 30 20"
          fill="none"
          stroke="#1F5FA8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 11 Q13 7 27 10 M19 3 Q23 7 28 10 Q22 13 19.5 17" />
        </svg>
        {to}
      </p>
      <p className={styles.resultTitle}>{title}</p>
      <p className={styles.resultWhere}>{where}</p>
    </div>
  );
}

function HighlightsPaper() {
  return (
    <Link href="/highlights" data-ink="pen" data-swing="1.1" className={`${styles.paper} ${styles.highlights}`}>
      <Opening />
      <span aria-hidden="true" className={styles.sheet}>
        <span className={styles.foldedSheet} />
        <span className={styles.fold} />
      </span>
      <Pin color="blue" />
      <PaperTitle name="homeHighlights" doodle="medal" size={54} />
      <Result {...home.assistant} to={<b className={styles.changedWords}>{home.assistant.to}</b>} />
      <Result {...home.loans} to={<Handwritten name="homeTo2Days" className={styles.changed} />} />
      <Result {...home.reports} to={<Handwritten name="homeTo1Week" className={styles.changed} />} />
      <p className={styles.more}>{home.moreHighlights}</p>
    </Link>
  );
}

function SkillsPaper() {
  return (
    <Link href="/skills" data-ink="pen" data-swing="1.1" className={`${styles.paper} ${styles.skills}`}>
      <Opening />
      <span aria-hidden="true" className={styles.sheet}>
        <svg width="100%" height="100%" viewBox="0 0 314 366" preserveAspectRatio="none">
          <path d={homeSkillsPaperBack} fill="#D9DEE5" />
          <clipPath id="skills-edge">
            <path d={homeSkillsPaper} />
          </clipPath>
          <path d={homeSkillsPaper} fill="#FEFDFA" />
          <g clipPath="url(#skills-edge)" fill="none" stroke="#BFCCDB" strokeWidth="1.5">
            {homeSkillsLines.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
            <path
              d="M46 -5 Q45 183 46.6 371"
              vectorEffect="non-scaling-stroke"
              stroke="#1F5FA8"
              strokeOpacity=".6"
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </span>
      <Pin color="pink" />
      <div className={styles.skillsTitle}>
        <div>
          <h2>
            <Handwritten name="homeSkills" />
          </h2>
          <p>{home.skillsIntro}</p>
        </div>
        <Doodle name="toolbox" size={48} />
      </div>
      <ul className={styles.skillList}>
        {skills.map((skill, i) => (
          <li key={skill.title}>
            <span>{i + 1}.</span>
            {skill.title}
          </li>
        ))}
        <li>{home.moreSkills}</li>
      </ul>
    </Link>
  );
}

function ProjectsPaper() {
  return (
    <Link href="/projects" data-ink="white-pen" data-swing="1.1" className={`${styles.paper} ${styles.projects}`}>
      <Opening />
      <span aria-hidden="true" className={styles.sheet}>
        <span className={`${styles.blueprintBack} ${edges.homeProjectsBack}`} />
        <span className={`${styles.blueprint} ${edges.homeProjects}`}>
          <svg width="100%" height="100%">
            <path d={homeBlueprintGrid} fill="none" stroke="#FFFFFF" strokeOpacity=".15" strokeWidth="1.2" />
          </svg>
        </span>
      </span>
      <Pin color="gold" />
      <PaperTitle name="homeProjects" doodle="rocket" size={54} />
      {projects.map((project) => (
        <div key={project.name} className={styles.entry}>
          <p>{project.name}</p>
          <p>{project.homeLine}</p>
        </div>
      ))}
    </Link>
  );
}

function ContactNote() {
  return (
    <div data-ink="pen" className={`${styles.paper} ${styles.contact}`}>
      <span aria-hidden="true" className={styles.stickyNote}>
        <span />
        <span />
      </span>
      <div className={styles.paperTitle}>
        <Link href="/contact">
          <Opening />
          <h2>
            <Handwritten name="homeContact" />
          </h2>
        </Link>
        <Doodle name="envelope" size={50} />
      </div>
      <p className={styles.contactLine}>{intros.contact}</p>
      <p className={styles.email}>
        <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
      </p>
      <p className={styles.profiles}>
        <OutLink href={profile.linkedin}>LinkedIn</OutLink>
        <OutLink href={profile.github}>GitHub</OutLink>
      </p>
    </div>
  );
}

function ResumePaper() {
  return (
    <div data-ink="pen" data-swing="1.1" className={`${styles.paper} ${styles.resume}`}>
      <span aria-hidden="true" className={styles.sheet}>
        <span className={`${styles.brownPaper} ${edges.homeResume}`} />
      </span>
      <Pin color="blue" />
      <div className={styles.paperTitle}>
        <div>
          <h2>
            <Handwritten name="homeResume" />
          </h2>
          <a href={profile.resume} download className={styles.download}>
            <span className="sr-only">Resume, </span>
            <span className="link">{labels.download}</span>
          </a>
        </div>
        <Doodle name="resume" size={56} />
      </div>
    </div>
  );
}
