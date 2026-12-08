
import type {
  ContentArticle,
} from "../types/content.types";

export const helpArticles: ContentArticle[] = [
  {
    slug: ["faq"],
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about shopping with Ishaalya.",

    sections: [
      {
        id: "unstitched",
        title: "What is an unstitched suit?",
        paragraphs: [
          "An unstitched suit contains fabric pieces that can be tailored according to your preferred measurements and style.",
        ],
      },
      {
        id: "product-details",
        title: "Where can I find product information?",
        paragraphs: [
          "Open any product page to explore its images, description, available variants and product information.",
        ],
      },
      {
        id: "find-products",
        title: "How can I find a particular product?",
        paragraphs: [
          "Use the search icon in our navigation or explore our collections to discover available creations.",
        ],
      },
    ],
  },

  {
    slug: ["orders"],
    title: "Order Assistance",
    description:
      "Get assistance with purchases and order-related questions.",

    sections: [
      {
        id: "order-reference",
        title: "Your Order Reference",
        paragraphs: [
          "Keep your order reference available when contacting customer support about a purchase.",
        ],
      },
      {
        id: "order-assistance",
        title: "Requesting Order Assistance",
        items: [
          "Provide your order reference.",
          "Explain your question or concern.",
          "Share relevant product information.",
        ],
      },
    ],
  },

  {
    slug: ["orders", "tracking"],
    title: "Tracking Your Order",
    description:
      "Learn how to request shipment and delivery updates.",

    sections: [
      {
        id: "tracking-details",
        title: "Shipment Information",
        paragraphs: [
          "Shipment tracking information depends on the delivery arrangements for your order.",
        ],
      },
      {
        id: "tracking-assistance",
        title: "Need Tracking Assistance?",
        paragraphs: [
          "Contact customer support with your order reference for help with delivery updates.",
        ],
      },
    ],
  },

  {
    slug: ["payments"],
    title: "Payment Assistance",
    description:
      "Find assistance with payment-related questions.",

    sections: [
      {
        id: "payment-methods",
        title: "Payment Methods",
        paragraphs: [
          "Available payment methods will be displayed when checkout and payment services are available.",
        ],
      },
      {
        id: "payment-issues",
        title: "Payment Issues",
        paragraphs: [
          "If you experience a payment issue, retain your transaction reference and contact customer support. Avoid sharing passwords, OTPs or complete card details.",
        ],
      },
    ],
  },

  {
    slug: ["product-care"],
    title: "Fabric and Product Care",
    description:
      "Care for your timeless creations with attention and consideration.",

    sections: [
      {
        id: "fabric-care",
        title: "Fabric Care",
        items: [
          "Follow product-specific care instructions.",
          "Avoid harsh cleaning products.",
          "Store delicate fabrics in a clean, dry place.",
          "Consult a professional cleaner when necessary.",
        ],
      },
    ],
  },
];
