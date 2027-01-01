import SitePage from "@/components/SitePage";

const eyebrow = "Services";
const title = "Diagnostics";
const description =
  "Accurate diagnostics support better treatment decisions. DreamLab Hospital offers reliable tests and reporting for timely care.";
const primaryLabel = "Book Appointment";
const primaryHref = "/patients/book-appointment";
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
