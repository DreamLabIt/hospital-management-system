import SitePage from "@/components/SitePage";

const eyebrow = "Legal";
const title = "Cookie Policy";
const description =
  "This page explains how cookies may be used to improve your browsing experience on the DreamLab Hospital website.";
const primaryLabel = "Privacy Policy";
const primaryHref = "/privacy";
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
