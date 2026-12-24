import type { Metadata } from 'next';
import { descriptions, intros, labels, profile } from '@/content/site';
import { Handwritten } from '@/components/Handwritten';
import { OutLink } from '@/components/OutLink';
import { PageTitle } from '@/components/PageTitle';
import { Pin } from '@/components/Pin';
import { Sheet } from '@/components/Sheet';
import { StickyNote } from '@/components/StickyNote';
import { Doodle } from '@/components/art/Doodle';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: descriptions.contact,
  alternates: { canonical: '/contact' },
};

const profiles = [
  { label: 'LinkedIn', text: profile.name, href: profile.linkedin },
  { label: 'GitHub', text: profile.githubName, href: profile.github },
];

export default function ContactPage() {
  return (
    <>
      <div className={styles.columns}>
        <StickyNote>
          <PageTitle
            title="contactContact"
            intro={intros.contact}
            doodle="envelope"
            doodleSize={112}
            className={styles.title}
          />
          <p className={styles.openTo}>{profile.openTo}</p>
          <p className={styles.way}>
            <span>Email</span>
            <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
          </p>
          {profiles.map((way) => (
            <p key={way.label} className={styles.way}>
              <span>{way.label}</span>
              <OutLink href={way.href}>{way.text}</OutLink>
            </p>
          ))}
          <p className={styles.location}>{profile.location}</p>
        </StickyNote>

        <div data-ink="pen" data-swing="1.1" className={styles.resume}>
          <Sheet tone="brown" edge="contactResume" />
          <Pin color="blue" />
          <div>
            <Handwritten name="contactResume" silent />
            <a href={profile.resume} download className={styles.download}>
              <span className="sr-only">Resume, </span>
              <span className="link">{labels.download}</span>
            </a>
          </div>
          <Doodle name="resume" size={84} />
        </div>
      </div>
    </>
  );
}
