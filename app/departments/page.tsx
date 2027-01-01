import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Departments";
const description =
  "Find specialized departments staffed by experienced doctors and care teams, focused on complete treatment for every stage of life.";
const primaryLabel = "Our Specialists";
const primaryHref = "/#specialists";
const secondaryLabel = "Book Appointment";
const secondaryHref = "/patients/book-appointment";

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
