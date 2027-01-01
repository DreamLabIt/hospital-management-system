import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Ambulance";
const description =
  "DreamLab Hospital ambulance support helps transport patients safely and promptly when urgent medical movement is needed.";
const primaryLabel = "Call Now";
const primaryHref = "tel:01558220134";
const secondaryLabel = "Emergency Care";
const secondaryHref = "/services/emergency";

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
