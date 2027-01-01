import SitePage from "@/components/SitePage";

const eyebrow = "Legal";
const title = "Privacy Policy";
const description =
  "DreamLab Hospital values your privacy. This page outlines how personal information is handled with care and responsibility.";
const primaryLabel = "Contact Us";
const primaryHref = "/contact";
const secondaryLabel = "Home";
const secondaryHref = "/";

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
