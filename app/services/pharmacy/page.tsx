import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Pharmacy";
const description =
  "Our pharmacy service helps patients access prescribed medicines conveniently with guidance and dependable availability.";
const primaryLabel = "Contact Us";
const primaryHref = "/contact";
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
