import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Orthopedics Department";
const description =
  "Treatment for bone, joint, and movement-related conditions, from injury care to rehabilitation and mobility support.";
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
