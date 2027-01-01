import SitePage from "@/components/SitePage";

const eyebrow = "Legal";
const title = "Terms & Conditions";
const description =
  "By using DreamLab Hospital digital services, users agree to follow these general terms and conditions.";
const primaryLabel = "Privacy Policy";
const primaryHref = "/privacy";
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
