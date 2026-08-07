import { notFound } from "next/navigation";
import { services, getServiceBySlug } from "@/components/Servici/data/services";
import ServicePageContent from "@/components/Servici/ServicePageContent";

const SITE_URL = "https://clinq-next.vercel.app";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Serviciu negăsit | Deental Baia Mare" };
  }

  const url = `${SITE_URL}/servicii/${service.slug}`;
  const ogImage = `${SITE_URL}${service.images?.[0]?.src || service.image}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      siteName: "Deental Baia Mare",
      images: [{ url: ogImage, width: 1200, height: 630, alt: service.title }],
      locale: "ro_RO",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const url = `${SITE_URL}/servicii/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.title,
    description: service.metaDescription,
    url,
    procedureType: "https://schema.org/NoninvasiveProcedure",
    provider: {
      "@type": "Dentist",
      name: "Deental Baia Mare",
      url: SITE_URL,
      telephone: "+40726306288",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Baia Mare",
        addressCountry: "RO",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Acasă", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Servicii", item: `${SITE_URL}/Servici` },
      { "@type": "ListItem", position: 3, name: service.title, item: url },
    ],
  };

  const faqSchema = service.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ServicePageContent service={service} />
    </>
  );
}
