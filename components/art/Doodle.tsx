// The small drawings, copied from the design: never regenerate or edit them.
import type { ReactNode } from 'react';

const drawings = {
  briefcase: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M10 34 Q50 31 91 34 Q93 58 90 85 Q50 88 11 85 Q8 60 10 34Z" fill="#B98545" />
      <path d="M44 53 H57 V66 H44Z" fill="#F2B632" />
      </g>
      <path d="M9 33 Q50 30 91 33 Q94 34 93 38 Q94 62 91 83 Q91 87 87 87 Q50 89 13 87 Q9 87 9 83 Q6 58 7 37 Q7 33 11 33" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M34 32 Q33 21 35 18 Q37 15 42 15 Q51 14 59 15 Q65 15 66 19 Q67 24 66 32" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M41 32 Q40 24 42 22 Q50 21 58 22 Q60 24 59 32" stroke="#1B2333" strokeWidth="2.9" />
      <path d="M8 51 Q25 60 43 60 M57 60 Q76 60 92 50" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M43 53 Q50 52 57 53 Q58 60 57 67 Q50 68 43 67 Q42 60 43 53Z" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M50 57 V62" stroke="#1B2333" strokeWidth="3.1" />
      <path d="M16 42 Q22 41 27 41 M15 76 Q16 80 21 80" stroke="#1B2333" strokeWidth="2.6" />
    </>
  ),
  medal: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M22 5 L44 5 L56 40 L38 46Z" fill="#1F4B8E" />
      <path d="M58 5 L80 5 L64 46 L46 40Z" fill="#1F4B8E" />
      <path d="M51 38 Q78 38 78 66 Q78 93 51 93 Q24 93 24 66 Q24 38 51 38Z" fill="#F2B632" />
      </g>
      <path d="M21 4 Q32 3 43 4 L51 28 L59 4 Q70 3 81 4 L67 42 M21 4 L36 42" stroke="#1B2333" strokeWidth="3.5" />
      <path d="M51 37 Q79 37 79 65 Q79 94 51 94 Q22 94 23 65 Q23 38 51 37Z" stroke="#1B2333" strokeWidth="3.5" />
      <path d="M51 49 L56 60 L68 61.5 L59 70 L61.5 82 L51 76 L40.5 82 L43 70 L34 61.5 L46 60Z" fill="#FEFDFA" stroke="#1B2333" strokeWidth="2.9" />
    </>
  ),
  toolbox: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M9 53 H92 V88 H9Z" fill="#1F4B8E" />
      <path d="M43 62 H58 V73 H43Z" fill="#FFFFFF" />
      <path d="M44 14 L51 4 L58 14 V48 H44Z" fill="#F2B632" />
      <path d="M72 10 H83 V31 H72Z" fill="#F2B632" />
      <path d="M18 12 L22 24 L30 24 L34 12 Q41 22 32 32 V48 H21 V32 Q11 24 18 12Z" fill="#C9D3DC" />
      </g>
      <path d="M8 53 Q50 50 92 53 Q94 70 91 88 Q50 91 9 88 Q6 70 8 53Z" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M8 65 Q25 66 42 65 M59 65 Q75 66 92 65" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M42 60 Q50 59 58 60 Q59 67 58 74 Q50 75 42 74 Q41 67 42 60Z" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M21 51 V33 Q11 26 15 15 Q16 12 18 11 L21 23 Q26 25 30 23 L33 11 Q41 20 36 28 Q34 32 32 33 V51" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M43 51 Q42 32 43 15 L50 3 L58 15 Q59 32 58 51" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M43 16 Q46 19 50 16 Q54 19 58 16 M50 18 V50" stroke="#1B2333" strokeWidth="2.9" />
      <path d="M48 7 L50 3 L53 7Z" fill="#1B2333" stroke="#1B2333" strokeWidth="2.6" />
      <path d="M71 30 Q70 20 72 11 Q77 7 82 11 Q84 20 83 30 Q77 33 71 30Z M77 32 V51" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M77 14 V26" stroke="#1B2333" strokeWidth="2.6" />
    </>
  ),
  rocket: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M50 6 Q70 22 68 50 L64 68 H37 L33 50 Q32 24 50 6Z" fill="none" />
      <path d="M50 6 Q61 14 65 27 H36 Q40 14 50 6Z" fill="none" />
      <path d="M33 46 Q17 54 17 75 L36 67Z M68 46 Q84 54 84 75 L65 67Z" fill="none" />
      <path d="M40 72 H61 Q62 84 51 96 Q39 85 40 72Z" fill="none" />
      <path d="M50 34 m-8 6 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0" fill="none" />
      </g>
      <path d="M50 4 Q70 20 68 48 Q67 58 63 68 Q50 70 37 68 Q33 58 32 48 Q31 21 50 4Z" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M36 26 Q50 30 64 26" stroke="#FFFFFF" strokeWidth="3.1" />
      <path d="M42 40 Q42 32 50 32 Q58 32 58 40 Q58 48 50 48 Q42 48 42 40Z" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M32 46 Q16 53 15 75 Q25 67 36 66 M68 46 Q84 53 85 75 Q75 67 64 66" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M40 70 Q38 84 50 97 Q63 84 60 70" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M47 74 Q46 81 50 86 Q55 81 53 74" stroke="#FFFFFF" strokeWidth="2.9" />
      <path d="M8 24 V34 M3 29 H13 M88 14 V22 M84 18 H92" stroke="#FFFFFF" strokeWidth="2.9" />
    </>
  ),
  envelope: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M8 25 H93 V80 H8Z" fill="#FFFFFF" />
      <path d="M8 25 H93 L51 56Z" fill="#1F4B8E" />
      </g>
      <path d="M7 24 Q50 21 93 24 Q95 52 92 80 Q50 83 8 80 Q5 52 7 24Z" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M8 25 Q30 42 47 55 Q50 57 53 55 Q72 41 92 25" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M9 79 Q22 66 36 53 M91 79 Q78 66 64 53" stroke="#1B2333" strokeWidth="3.1" />
    </>
  ),
  resume: (
    <>
      <g transform="translate(2.2 2)">
      <path d="M18 8 H64 L83 28 V93 H18Z" fill="#FFFFFF" />
      <path d="M64 8 L83 28 H64Z" fill="#F2B632" />
      <path d="M28 21 H51 V46 H28Z" fill="#C6D2DC" />
      </g>
      <path d="M17 7 Q40 5 63 7 L83 27 Q85 60 82 93 Q50 95 18 93 Q15 50 17 7Z" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M63 7 Q62 18 64 28 Q74 29 83 27" stroke="#1B2333" strokeWidth="3.6" />
      <path d="M27 20 Q39 19 51 20 Q52 33 51 46 Q39 47 27 46 Q26 33 27 20Z" stroke="#1B2333" strokeWidth="3.1" />
      <path d="M34 29 Q34 24 39 24 Q44 24 44 29 Q44 35 39 35 Q34 35 34 29Z M30 45 Q31 38 39 38 Q47 38 48 45" stroke="#1B2333" strokeWidth="2.9" />
      <path d="M59 38 Q67 37 74 38 M59 45 Q66 46 74 45 M27 57 Q50 55 74 57 M27 67 Q50 69 74 67 M27 77 Q42 75 58 77" stroke="#1B2333" strokeWidth="3.1" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type DoodleName = keyof typeof drawings;

export function Doodle({ name, size, className }: { name: DoodleName; size: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 -1 100 101"
      width={size}
      height={size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', flex: 'none', overflow: 'visible' }}
    >
      {drawings[name]}
    </svg>
  );
}
