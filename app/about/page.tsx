import SitePage from "@/components/SitePage";

const eyebrow = "About Us";
const title = "About DreamLab Hospital";
const description =
  "Learn about DreamLab Hospital, our values, and our commitment to compassionate, high-quality healthcare for every patient.";
const primaryLabel = "Contact Us";
const primaryHref = "/contact";
const secondaryLabel = "Our Services";
const secondaryHref = "/services";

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
