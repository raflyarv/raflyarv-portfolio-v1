export type ExperiencePhase = "cimb-cipta" | "internship" | "university";
export type ExperienceTrack = "professional" | "university";
export type ExperienceSubCategory =
  | "cimb-cipta"
  | "bca-intern"
  | "uni-research"
  | "uni-teaching";

export interface Period {
  start: string; // "YYYY-MM"
  end: string; // "YYYY-MM" | "Present"
}

export interface ExperienceData {
  id: string;
  period: Period;
  position: string;
  company: string;
  programGroup?: string;
  phase: ExperiencePhase;
  track: ExperienceTrack;
  subCategory: ExperienceSubCategory;
  roleBadge: string;
  domainTags: string[];
  description: string;
  builtWith: string[];
  companyWebsite: string;
}

export interface ExperienceDataset {
  experiences: ExperienceData[];
}

export type ProjectCategory = "Web" | "Mobile" | "UI/UX";

export interface ProjectData {
  id: string;
  year: string;
  previewImg: string;
  name: string;
  role: string;
  organization: string;
  description: string;
  device: string;
  category: ProjectCategory;
  highlightTag?: string;
  builtWith: string[];
  link: string;
  githubLink: string;
  gitlabLink: string;
  figmaLink: string;
}

export interface ProjectsDataset {
  projects: ProjectData[];
}

export interface ProjectArchiveData {
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  builtWith: string[];
  githubLink: string;
  link: string;
}

export interface PastProjectsDataset {
  projectArchive: ProjectArchiveData[];
}

export type ShelfCategory = "Books" | "Sci-Fi & Cinema";
export type ShelfMedium = "Book" | "Film" | "Series";
export type ShelfStatus =
  | "Currently Reading"
  | "All-Time Favorite"
  | "Watching"
  | "Completed";
export type ShelfMascotId =
  | "rocky"
  | "trisolaris"
  | "sandworm"
  | "gargantua"
  | "rocinante"
  | "heptapod"
  | "default";

export interface ShelfItem {
  id: string;
  title: string;
  creator: string;
  medium: ShelfMedium;
  category: ShelfCategory;
  status: ShelfStatus;
  year: string;
  mascot?: ShelfMascotId;
  tags: string[];
  note: string;
}

export interface ShelfDataset {
  subtitle: string;
  items: ShelfItem[];
}

export interface FocusOrbitCard {
  label: string;
  value: string;
  detail: string;
}

export interface StackGroup {
  domain: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  label: string;
}

export interface ProfileData {
  greeting: string;
  firstName: string;
  lastName: string;
  handle: string;
  statusBadge: string;
  roleHeadline: string;
  roleSubline: string;
  coordinates: string;
  location: string;
  bio: {
    short: {
      lead: string;
      highlightOne: string;
      middle: string;
      highlightTwo: string;
      end: string;
    };
    extended: string[];
  };
  focusOrbit: FocusOrbitCard[];
  stackGroups: StackGroup[];
  socials: SocialLink[];
}
