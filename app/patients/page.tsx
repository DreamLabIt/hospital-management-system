import SitePage from "@/components/SitePage";

const eyebrow = "Patients";
const title = "Patient Information";
const description =
  "Helpful resources for patients and families, including appointments, portal access, records, and billing support.";
const primaryLabel = "Book Appointment";
const primaryHref = "/patients/book-appointment";
const secondaryLabel = "Contact Us";
const secondaryHref = "/contact";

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
