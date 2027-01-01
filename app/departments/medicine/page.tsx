import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Medicine Department";
const description =
  "Comprehensive medical care for acute and chronic conditions with careful diagnosis, treatment planning, and follow-up.";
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
