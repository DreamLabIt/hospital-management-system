import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Cardiology Department";
const description =
  "Heart care services focused on prevention, diagnosis, and treatment, delivered with urgency, expertise, and compassion.";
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
