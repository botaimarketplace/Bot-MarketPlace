import type { CollectionConfig } from "payload";

export const Bots: CollectionConfig = {
  slug: "bots",
  admin: {
    useAsTitle: "name",
    group: "Content",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "subtitle",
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
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "industry",
      type: "relationship",
      relationTo: "industries",
      required: true,
    },
    {
      name: "problems",
      type: "array",
      fields: [{ name: "problem", type: "text" }],
    },
    {
      name: "howItWorks",
      type: "array",
      fields: [
        { name: "step", type: "text" },
        { name: "description", type: "textarea" },
      ],
    },
    {
      name: "features",
      type: "array",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
      ],
    },
    {
      name: "useCases",
      type: "array",
      fields: [
        { name: "industry", type: "text" },
        { name: "useCase", type: "textarea" },
      ],
    },
    {
      name: "integrations",
      type: "array",
      fields: [{ name: "integration", type: "text" }],
    },
    {
      name: "compliance",
      type: "array",
      fields: [{ name: "item", type: "text" }],
    },
    {
      name: "pricing",
      type: "textarea",
    },
    {
      name: "faqs",
      type: "array",
      fields: [
        { name: "question", type: "text" },
        { name: "answer", type: "textarea" },
      ],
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
