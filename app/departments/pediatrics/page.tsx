import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Pediatrics Department";
const description =
  "Child-focused healthcare for newborns, infants, and adolescents, with gentle care and guidance for families.";
const primaryLabel = "Book Appointment";
const primaryHref = "/patients/book-appointment";
const secondaryLabel = "All Departments";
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
