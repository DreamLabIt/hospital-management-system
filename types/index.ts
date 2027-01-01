// Menu types
export type MenuSubItem = {
  label: string;
  href: string;
};

export type MenuItem = {
  label: string;
  href: string;
  subItems: MenuSubItem[];
};

// Department type
export type Department = {
  title: string;
  description: string;
};

// Specialist type
export type Specialist = string;

// News/Blog type
export type NewsItem = {
  category: string;
  title: string;
  description: string;
};

// Why trust us type
export type TrustFactor = {
  title: string;
  description: string;
};

// Stat type
export type Stat = {
  value: string;
  label: string;
};

// About item type
export type AboutItem = {
  title: string;
  content: string;
};

// Gallery image type
export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

// Testimonial type
export type Testimonial = {
  name: string;
  age: number;
  treatment: string;
  image: string;
  rating: number;
  text: string;
};
