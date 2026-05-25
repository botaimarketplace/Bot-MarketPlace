import type { CollectionConfig } from "payload";

export const Industries: CollectionConfig = {
  slug: "industries",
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
      name: "icon",
      type: "select",
      options: [
        { label: "Shopping Cart", value: "shopping-cart" },
        { label: "Building", value: "building" },
        { label: "Heart Pulse", value: "heart-pulse" },
        { label: "Graduation Cap", value: "graduation-cap" },
        { label: "Plane", value: "plane" },
        { label: "Megaphone", value: "megaphone" },
        { label: "Share 2", value: "share-2" },
        { label: "Users", value: "users" },
        { label: "Scale", value: "scale" },
        { label: "Factory", value: "factory" },
        { label: "Car", value: "car" },
      ],
    },
    {
      name: "problems",
      type: "array",
      fields: [{ name: "problem", type: "text" }],
    },
    {
      name: "opportunities",
      type: "array",
      fields: [{ name: "opportunity", type: "text" }],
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
