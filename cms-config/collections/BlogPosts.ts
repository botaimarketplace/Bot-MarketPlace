import type { CollectionConfig } from "payload";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  admin: {
    useAsTitle: "title",
    group: "Content",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "excerpt",
      type: "textarea",
    },
    {
      name: "content",
      type: "richText",
      required: true,
    },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Automation by Industry", value: "Automation by Industry" },
        { label: "AI Bots Explained", value: "AI Bots Explained" },
        { label: "ROI Case Studies", value: "ROI Case Studies" },
        { label: "Compliance & Security", value: "Compliance & Security" },
        { label: "AI vs Human Workflows", value: "AI vs Human Workflows" },
      ],
    },
    {
      name: "author",
      type: "text",
    },
    {
      name: "publishedDate",
      type: "date",
      required: true,
    },
    {
      name: "metaTitle",
      type: "text",
    },
    {
      name: "metaDescription",
      type: "textarea",
    },
  ],
};
