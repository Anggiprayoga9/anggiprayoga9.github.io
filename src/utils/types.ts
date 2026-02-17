export type ProjectData = {
  slug: string;
  title: string | string[];
  category: string;
  description: string;
  shortDescription: string;
  image: string;
  tags: string[];
  color: string;
  liveUrl?: string;
  githubUrl?: string;

  screenshots: {
    src: string;
    alt: string;
    description?: string;
  }[];

  highlights: {
    icon: React.ElementType;
    title: string;
    detail: string;
  }[];
};
