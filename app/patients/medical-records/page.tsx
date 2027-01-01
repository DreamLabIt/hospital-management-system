import SitePage from "@/components/SitePage";

const eyebrow = "Patients";
const title = "Medical Records";
const description =
  "Patient medical records support continuity of care. Contact our team for guidance on accessing your records securely.";
const primaryLabel = "Contact Us";
const primaryHref = "/contact";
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
