export const BIRTH_YEAR = 2001;
export const BIRTH_MONTH_INDEX = 5; // June (0-indexed)
export const BIRTH_DAY = 21;
export const END_YEAR = 2099;

export type EraId =
  | 'childhood'
  | 'ssvm1'
  | 'ssvm2'
  | 'rajdhani'
  | 'bca'
  | 'mca'
  | 'career'
  | 'future';

export type SceneType =
  | 'birth'
  | 'toddler'
  | 'bike-school'
  | 'primary-school'
  | 'school-transfer'
  | 'high-school'
  | 'plus-two'
  | 'plus-two-grad'
  | 'bca'
  | 'ojee-mca'
  | 'gate-2025'
  | 'engineer'
  | 'engineer-now'
  | 'future-blank';

export interface EraConfig {
  id: EraId;
  label: string;
  accent: string;
}

export interface LifeYearEntry {
  year: number;
  age: number;
  status: 'lived' | 'current' | 'future';
  era: EraId;
  scene: SceneType;
  title: string;
  institution: string;
  stageTag: string;
  photo?: string;
  photoPosition?: string;
  photoLabel?: string;
}

export const ERAS: Record<EraId, EraConfig> = {
  childhood: { id: 'childhood', label: 'Early Childhood', accent: '#F59E0B' },
  ssvm1: { id: 'ssvm1', label: 'S.S.V.M School - 1', accent: '#FB923C' },
  ssvm2: { id: 'ssvm2', label: 'S.S.V.M School - 2', accent: '#2DD4BF' },
  rajdhani: { id: 'rajdhani', label: 'Rajdhani College (+2 Science)', accent: '#38BDF8' },
  bca: { id: 'bca', label: 'BCA • ITER, SOA University', accent: '#818CF8' },
  mca: { id: 'mca', label: 'OJEE & MCA • ITER, SOA University', accent: '#A78BFA' },
  career: { id: 'career', label: 'Meritech Software Pvt. Ltd.', accent: '#34D399' },
  future: { id: 'future', label: 'Unwritten Future', accent: '#64748B' },
};

type FixedLifeEntry = Omit<LifeYearEntry, 'year' | 'age' | 'status'>;

const LIVED_YEAR_ENTRIES: Record<number, FixedLifeEntry> = {
  2001: {
    title: 'Born (21 Jun 2001)',
    institution: 'Home & Family',
    stageTag: '21 Jun 2001',
    era: 'childhood',
    scene: 'birth',
  },
  2002: {
    title: 'Early Childhood',
    institution: 'Home & Family',
    stageTag: 'Age 1',
    era: 'childhood',
    scene: 'toddler',
  },
  2003: {
    title: 'Toddler Years',
    institution: 'Home & Family',
    stageTag: 'Age 2',
    era: 'childhood',
    scene: 'toddler',
  },
  2004: {
    title: 'S.S.V.M School - 1',
    institution: '',
    stageTag: 'Age 3',
    era: 'ssvm1',
    scene: 'bike-school',
  },
  2005: {
    title: 'LKG (Lower Kindergarten)',
    institution: 'S.S.V.M School - 1',
    stageTag: 'LKG',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2006: {
    title: 'UKG (Upper Kindergarten)',
    institution: 'S.S.V.M School - 1',
    stageTag: 'UKG',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2007: {
    title: 'Class 1',
    institution: 'S.S.V.M School - 1',
    stageTag: 'Class 1',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2008: {
    title: 'Class 2',
    institution: 'S.S.V.M School - 1',
    stageTag: 'Class 2',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2009: {
    title: 'Class 3',
    institution: 'S.S.V.M School - 1',
    stageTag: 'Class 3',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2010: {
    title: 'Class 4',
    institution: 'S.S.V.M School - 1',
    stageTag: 'Class 4',
    era: 'ssvm1',
    scene: 'primary-school',
  },
  2011: {
    title: 'Class 5 & School Transition',
    institution: 'S.S.V.M School - 1 → S.S.V.M School - 2',
    stageTag: 'Class 5 • Switch',
    era: 'ssvm2',
    scene: 'school-transfer',
  },
  2012: {
    title: 'Class 6',
    institution: 'S.S.V.M School - 2',
    stageTag: 'Class 6',
    era: 'ssvm2',
    scene: 'high-school',
  },
  2013: {
    title: 'Class 7',
    institution: 'S.S.V.M School - 2',
    stageTag: 'Class 7',
    era: 'ssvm2',
    scene: 'high-school',
  },
  2014: {
    title: 'Class 8',
    institution: 'S.S.V.M School - 2',
    stageTag: 'Class 8',
    era: 'ssvm2',
    scene: 'high-school',
  },
  2015: {
    title: 'Class 9',
    institution: 'S.S.V.M School - 2',
    stageTag: 'Class 9',
    era: 'ssvm2',
    scene: 'high-school',
  },
  2016: {
    title: 'Class 10 Board & Joined +2 Science',
    institution: 'S.S.V.M School - 2 → Rajdhani College',
    stageTag: 'Class 10 → +2 Sci',
    era: 'rajdhani',
    scene: 'plus-two',
  },
  2017: {
    title: '+2 Science',
    institution: 'Rajdhani College',
    stageTag: '+2 Science',
    era: 'rajdhani',
    scene: 'plus-two',
  },
  2018: {
    title: '+2 Science Passout',
    institution: 'Rajdhani College',
    stageTag: '2018 Passout',
    era: 'rajdhani',
    scene: 'plus-two-grad',
  },
  2019: {
    title: 'Started BCA (2019–2021)',
    institution: 'ITER, SOA University',
    stageTag: 'BCA • Year 1',
    era: 'bca',
    scene: 'bca',
  },
  2020: {
    title: 'BCA (2nd Year)',
    institution: 'ITER, SOA University',
    stageTag: 'BCA • Year 2',
    era: 'bca',
    scene: 'bca',
  },
  2021: {
    title: 'BCA Graduate (2019–2021)',
    institution: 'ITER, SOA University',
    stageTag: 'BCA Passout',
    era: 'bca',
    scene: 'bca',
    photo: '/photos/bca-graduation.jpg',
    photoPosition: '36% 18%',
    photoLabel: 'BCA Graduation Ceremony — ITER, SOA University',
  },
  2022: {
    title: 'Scored OJEE Rank 85 & Started MCA',
    institution: 'ITER, SOA University',
    stageTag: 'OJEE #85 • MCA',
    era: 'mca',
    scene: 'ojee-mca',
  },
  2023: {
    title: 'MCA (2nd Year)',
    institution: 'ITER, SOA University',
    stageTag: 'MCA • Year 2',
    era: 'mca',
    scene: 'ojee-mca',
  },
  2024: {
    title: 'MCA Passout & Joined Nov 2024 as Software Engineer',
    institution: 'ITER, SOA → Meritech Software Pvt. Ltd.',
    stageTag: 'MCA • Nov 2024 Joined',
    era: 'career',
    scene: 'engineer',
    photo: '/photos/mca-graduation.jpg',
    photoPosition: '34% 22%',
    photoLabel: 'MCA Graduation Ceremony — ITER, SOA University (2024)',
  },
  2025: {
    title: 'Software Engineer & Cleared GATE CSE 2025',
    institution: 'Meritech Software Pvt. Ltd. • GATE CSE 2025',
    stageTag: 'GATE CSE 2025',
    era: 'career',
    scene: 'gate-2025',
  },
};

export function getExactAge(date: Date): number {
  let age = date.getFullYear() - BIRTH_YEAR;
  if (
    date.getMonth() < BIRTH_MONTH_INDEX ||
    (date.getMonth() === BIRTH_MONTH_INDEX && date.getDate() < BIRTH_DAY)
  ) {
    age -= 1;
  }
  return age;
}

export function buildLifeYears(liveYear: number): LifeYearEntry[] {
  const activeBoundary = Math.max(2026, liveYear);

  return Array.from({ length: END_YEAR - BIRTH_YEAR + 1 }, (_, index) => {
    const year = BIRTH_YEAR + index;
    const age = index;
    const fixedEntry = LIVED_YEAR_ENTRIES[year];

    if (fixedEntry) {
      return {
        year,
        age,
        status: year === liveYear ? 'current' : 'lived',
        ...fixedEntry,
      };
    }

    if (year <= activeBoundary) {
      const isNow = year === liveYear;
      return {
        year,
        age,
        status: isNow ? 'current' : 'lived',
        era: 'career',
        scene: isNow ? 'engineer-now' : 'engineer',
        title: isNow ? 'Working as Software Engineer' : 'Software Engineer',
        institution: 'Meritech Software Private Limited',
        stageTag: isNow ? 'Working Now' : 'Software Engineer',
      };
    }

    return {
      year,
      age,
      status: 'future',
      era: 'future',
      scene: 'future-blank',
      title: 'Blank',
      institution: '',
      stageTag: 'Blank',
    };
  });
}
