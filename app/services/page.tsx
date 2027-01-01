import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Our Services";
const description =
  "Explore DreamLab Hospital services designed to support prevention, diagnosis, treatment, and recovery under one trusted roof.";
const primaryLabel = "Book Appointment";
const primaryHref = "/patients/book-appointment";
const secondaryLabel = "Departments";
const secondaryHref = "/departments";

export default function Page() {
  return (
    <SitePage
      eyebrow={eyebrow}
      title={title}
      description={description}
      primaryAction={{ label: primaryLabel, href: primaryHref }}
      secondaryAction={{ label: secondaryLabel, href: secondaryHref }}
    />
  );
}
