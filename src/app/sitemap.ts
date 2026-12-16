import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { models } from "@/lib/models";

import { regions } from "@/lib/regions";
import { images as img } from "@/lib/images";

export const dynamic = "force-static";

const BUILD_TIME = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const now = BUILD_TIME;
  const url = (p: string) => `${site.url}${p}`;

  const statics: MetadataRoute.Sitemap = [
    {
      url: url("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [url(img.hero), url(img.oncesi), url(img.sonrasi)],
    },
    { url: url("/hizmetlerimiz"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/prefabrik-evler"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/hizmet-bolgeleri"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/hakkimizda"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/sss"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/iletisim"), lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: url("/teklif-al"), lastModified: now, changeFrequency: "yearly", priority: 0.9 },
    { url: url("/gizlilik-politikasi"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...statics,
    ...services.map((s) => ({
      url: url(`/hizmetlerimiz/${s.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [url(s.image)],
    })),
    ...models.map((m) => ({
      url: url(`/prefabrik-evler/${m.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [url(m.image)],
    })),
    ...regions.map((r) => ({
      url: url(`/hizmet-bolgeleri/${r.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
