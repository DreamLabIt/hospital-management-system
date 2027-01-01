import SitePage from "@/components/SitePage";

const eyebrow = "Patients";
const title = "Billing Information";
const description =
  "Get clear billing support and assistance with payment-related questions from the DreamLab Hospital team.";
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
