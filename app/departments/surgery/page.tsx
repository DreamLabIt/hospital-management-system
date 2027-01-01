import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Surgery Department";
const description =
  "Safe surgical care supported by experienced surgeons, modern facilities, and patient-focused pre- and post-operative support.";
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
