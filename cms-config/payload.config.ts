import { buildConfig } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { Industries } from "./collections/Industries";
import { Bots } from "./collections/Bots";
import { BlogPosts } from "./collections/BlogPosts";
import { CaseStudies } from "./collections/CaseStudies";
import { Pages } from "./collections/Pages";

export default buildConfig({
  editor: lexicalEditor(),
  collections: [Industries, Bots, BlogPosts, CaseStudies, Pages],
  plugins: [
    seoPlugin({
      collections: ["industries", "bots", "blog-posts", "case-studies", "pages"],
      uploadsCollection: "media",
    }),
  ],
  typescript: {
    outputFile: "cms-config/generated-types.ts",
  },
});
