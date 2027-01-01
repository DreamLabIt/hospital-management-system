import SitePage from "@/components/SitePage";

const eyebrow = "Blogs";
const title = "Health Blogs & News";
const description =
  "Read hospital updates, health tips, and awareness articles from DreamLab Hospital to support informed, healthy living.";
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
