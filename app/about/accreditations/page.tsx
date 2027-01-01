import SitePage from "@/components/SitePage";

const eyebrow = "About Us";
const title = "Accreditations";
const description =
  "DreamLab Hospital follows recognized healthcare standards and quality practices to ensure safe and dependable patient care.";
const primaryLabel = "About DreamLab Hospital";
const primaryHref = "/about/dreamlab-hospital";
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
