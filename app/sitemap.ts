import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: "https://post-install-arch.vercel.app",
      lastModified: new Date(),
    }
  ];
}
