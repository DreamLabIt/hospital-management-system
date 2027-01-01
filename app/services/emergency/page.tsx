import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Emergency Care";
const description =
  "Our emergency team is ready to respond quickly with trained professionals and essential lifesaving support when every second matters.";
const primaryLabel = "Call Emergency";
const primaryHref = "tel:01558220134";
const secondaryLabel = "All Services";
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
