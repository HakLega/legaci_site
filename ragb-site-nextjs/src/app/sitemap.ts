import type { MetadataRoute } from "next";
import { site } from "../data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: site.url + "/servicos" },
    { url: site.url + "/contato" },
    { url: site.url + "/privacidade" },
  ];
}
