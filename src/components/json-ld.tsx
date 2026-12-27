import { images } from "@/config/images";
import { site } from "@/config/site";

const abs = (path: string) => new URL(path, site.url).href;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function StoreJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", name: site.name, url: abs("/") },
          {
            "@type": "GardenStore",
            name: site.name,
            url: abs("/"),
            image: abs(images.icon),
            logo: abs(images.logo),
            telephone: site.phone.replace(/^0/, "+84"),
            email: site.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Chân Cầu Mai Lĩnh, Biên Giang, Chương Mỹ",
              addressLocality: "Hà Nội",
              addressCountry: "VN",
            },
          },
        ],
      }}
    />
  );
}

/** items không gồm "Trang chủ" */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Trang chủ", path: "/" }, ...items].map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: abs(item.path),
        })),
      }}
    />
  );
}
