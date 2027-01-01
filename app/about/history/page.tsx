import SitePage from "@/components/SitePage";

const eyebrow = "About Us";
const title = "Our History";
const description =
  "From our founding to today, DreamLab Hospital has grown with a focus on modern medicine, skilled professionals, and community trust.";
const primaryLabel = "Accreditations";
const primaryHref = "/about/accreditations";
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
