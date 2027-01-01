import SitePage from "@/components/SitePage";

const eyebrow = "Departments";
const title = "Gynae & Obstetrics";
const description =
  "Dedicated women's health services including pregnancy care, delivery support, and gynecological treatment in a caring environment.";
const primaryLabel = "Book Appointment";
const primaryHref = "/patients/book-appointment";
const secondaryLabel = "All Departments";
const secondaryHref = "/departments";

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
