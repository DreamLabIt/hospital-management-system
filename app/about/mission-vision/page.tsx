import SitePage from "@/components/SitePage";

const eyebrow = "About Us";
const title = "Mission & Vision";
const description =
  "Our mission is to deliver accessible, high-quality healthcare. Our vision is to be a trusted leader in clinical excellence and compassionate service.";
const primaryLabel = "Our History";
const primaryHref = "/about/history";
const secondaryLabel = "About Us";
const secondaryHref = "/about";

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
