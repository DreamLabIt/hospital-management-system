import SitePage from "@/components/SitePage";

const eyebrow = "About Us";
const title = "About DreamLab Hospital";
const description =
  "DreamLab Hospital is a multispecialty healthcare institution dedicated to safe, reliable, and patient-centered medical care.";
const primaryLabel = "Mission & Vision";
const primaryHref = "/about/mission-vision";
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
