// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.vimalaschool.in', lastModified: new Date(), priority: 1 },
    { url: 'https://www.vimalaschool.in/about', lastModified: new Date(), priority: 0.8 },
    { url: 'https://www.vimalaschool.in/admissions', lastModified: new Date(), priority: 0.9 },
    { url: 'https://www.vimalaschool.in/contact', lastModified: new Date(), priority: 0.7 },
  ];
}