import SitePage from "@/components/SitePage";

const eyebrow = "Contact Us";
const title = "Contact DreamLab Hospital";
const description =
  "We are here to help. Reach DreamLab Hospital for appointments, emergency support, and general healthcare inquiries.";
const primaryLabel = "Call Now";
const primaryHref = "tel:01558220134";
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
