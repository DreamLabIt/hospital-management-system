import SitePage from "@/components/SitePage";

const eyebrow = "Patients";
const title = "Patient Portal";
const description =
  "Access patient services and stay connected with your care journey. Sign in to manage your hospital-related information.";
const primaryLabel = "Login";
const primaryHref = "/login";
const secondaryLabel = "Register";
const secondaryHref = "/register";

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
