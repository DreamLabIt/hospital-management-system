import type { MenuItem, Department, NewsItem, TrustFactor } from "@/types";

export const menuItems: MenuItem[] = [
  { label: "About Us", subItems: ["About DreamLab Hospital", "Mission & Vision"] },
  { label: "Services", subItems: ["Emergency", "Diagnostics", "Pharmacy"] },
  { label: "Departments", subItems: ["Medicine", "Surgery", "Gynae & Obstetrics"] },
  { label: "Asthar Thikana", subItems: [] },
  { label: "Blogs", subItems: [] },
  { label: "Contact Us", subItems: [] },
];

export const trustFactors: TrustFactor[] = [
  {
    title: "Excellent Services",
    description: "Clinical excellence must be the priority for any health care service provider. DreamLab Hospital ensures the best healthcare service comprise of professional (clinical) service excellence with outstanding personal service.",
  },
  {
    title: "Qualified Doctors",
    description: "DreamLab Hospital aims to provide the highest possible level of care by the qualified consultants from India, Singapore, USA, UK & quality hospitals in the Middle East.",
  },
  {
    title: "ICU & NICU",
    description: "Nowadays, there are a lot of critical patients. People are worried and anxious about the care of critical patients. We are happy to have one of the best ICU departments.",
  },
];

export const departments: Department[] = [
  {
    title: "Emergency and Primary Care Unit",
    description: "DreamLab Hospital has a well establish and fully equipped emergency department. This department is providing 24 hours emergency care to the patients. All type of emergencies are dealt with care.",
  },
  {
    title: "Burn, Plastic and Cosmetic Surgery",
    description: "The Plastic Surgery Department at DreamLab Hospital is a leader in reconstructive surgery in Bangladesh, meeting the diverse needs of patients with dedication and expertise.",
  },
  {
    title: "Medicine and Diabetes Unit",
    description: "Diseases are growing day by day. People are worried about the emergency medical care. DreamLab Hospital glad to inform you to provide unparallel, quality medical service to the people of Bangladesh.",
  },
  {
    title: "Gynae and Obstetrics Unit",
    description: "DreamLab Hospital is a multi-disciplinary well equipped hospital. We have a modernized well equipped gynaecology and obstetrics unit. We provide full time consultant of gynae and obstetrics.",
  },
  {
    title: "Newborn and Pediatric Care Unit",
    description: "DreamLab Hospital has a well established & highly equipped pediatric & Neonatal Intensive Care unit. This unit is providing best service to the pediatric patients round the clock.",
  },
  {
    title: "General and Laparoscopic Surgery",
    description: "DreamLab Hospital has well established and highly equipped general and laparoscopic surgery unit. This unit is providing a quality service to patients. Surgeries are done here as follows.",
  },
];

export const specialists: string[][] = [
  "Arthroscopy & Joint Replacement Center|Burn, Plastic & Cosmetic Surgery|Cardiology Unit|Chest Medicine Unit|Chest Surgery Unit|DreamLab Diabetic Centre|Corona Isolation Unit|Dental Maxillofacial Surgery & Implant Unit".split("|"),
  "Emergency & Primary Care Unit|Arthroscopy & Joint Replacement Center|ENT Unit|Executive Package for Investigation|Gastroenterology & Hepatobiliary Systems|General & Laparoscopic Surgery|Gynae & Obstetrics Unit|Haemato-oncology unit".split("|"),
  "High Dependency Unit (HDU)|Intensive Care Unit (ICU)|Kidney & Dialysis Unit|Medicine & Diabetes unit|Neonatal Intensive Care Unit (NICU)|Nephrology|Neuro- Surgery Unit|Newborn & Paediatric care Unit".split("|"),
  "Nutrition & Dieting Counseling Unit|Oncology (Cancer) unit|Orthopedic & Traumatology Center|Pain management Centre|Skin & Dermatology Unit|Speech Therapy Centre|Stroke & Neuro-Medicine unit|Urology Unit".split("|"),
];

export const newsItems: NewsItem[] = [
  {
    category: "News",
    title: "Ashthar Thikana",
    description: "DreamLab Hospital is proud to announce the grand opening of a new department, Ashthar Thikana, dedicated to providing...",
  },
  {
    category: "Blog",
    title: "Child Health Awareness",
    description: "Ensuring the proper growth and development of a child is a top priority for every parent. Proper nutrition and...",
  },
  {
    category: "News",
    title: "Free Medical Camp",
    description: "DreamLab Hospital will hold a Free Medical Camp on October 20, 2024, from 9:00 AM to 4:00 PM. The event is open to...",
  },
  {
    category: "Blog",
    title: "Plastic Surgery",
    description: "Burn injuries can have a lasting physical and emotional impact...",
  },
];
