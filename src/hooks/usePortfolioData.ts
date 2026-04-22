import data from "../constants/data.json";

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  links: {
    repo: string;
    demo?: string;
  };
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
};

export type Skill = {
  category: string;
  items: string[];
};

export type Profile = {
  name: string;
  role: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  image: string;
};

export const usePortfolioData = () => {
  return {
    profile: data.profile as Profile,
    projects: data.projects as Project[],
    experience: data.experience as Experience[],
    skills: data.skills as Skill[],
  };
};
