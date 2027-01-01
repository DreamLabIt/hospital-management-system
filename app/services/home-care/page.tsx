import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Home Care";
const description =
  "Home care services bring compassionate medical support closer to patients who need follow-up care in a comfortable setting.";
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
