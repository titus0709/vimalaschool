// components/SchoolSchema.tsx
export default function SchoolSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "School",
    "name": "Vimala Matric Higher Secondary School",
    "description": "A premier matriculation higher secondary school in Chennimalai, Erode district, Tamil Nadu.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Chennimalai - Uthukuli Road, Thoppupalayam",
      "addressLocality": "Chennimalai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "638051",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      // Replace with your school's actual coordinates from Google Maps
      "latitude": "10.992259073819744",
      "longitude": "77.560928"
    },
    "telephone": "+91-63821 27346",
    "url": "https://www.vimalaschool.in",
    "sameAs": [
      "https://www.facebook.com/vimalaschool"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}