import SitePage from "@/components/SitePage";

const eyebrow = "Asthar Thikana";
const title = "Asthar Thikana";
const description =
  "Asthar Thikana is a DreamLab Hospital initiative focused on supportive care and community wellbeing in a calm, trusted environment.";
const primaryLabel = "Contact Us";
const primaryHref = "/contact";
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
