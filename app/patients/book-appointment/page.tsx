import SitePage from "@/components/SitePage";

const eyebrow = "Patients";
const title = "Book Appointment";
const description =
  "Schedule your visit with DreamLab Hospital. Call us for quick booking assistance or use the contact page for support.";
const primaryLabel = "Call to Book";
const primaryHref = "tel:01558220134";
const secondaryLabel = "Patient Portal";
const secondaryHref = "/patients/patient-portal";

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
