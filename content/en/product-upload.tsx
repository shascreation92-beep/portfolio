import { PriceSentence } from "@/components/gates";
import type { Page } from "../types";
import { questions as q } from "./questions";

export const productUpload: Page = {
  path: "/services/shopify-product-upload/",
  parent: "/services/",
  lang: "en",
  title: "Shopify Product Upload and Data Entry - Nexven SEO",
  description: "E-commerce product data entry services for Shopify stores. Send a sheet and images. We check, format and import your products. See scope, steps and price.",
  h1: "Shopify product upload and data entry",
  crumb: "Shopify product upload",
  answer: (
    <p>
      Our e-commerce product data entry services turn your supplier sheet into clean Shopify products. We format the file, check it and import it. They
      suit stores with a new range, a new supplier or a move to Shopify.
      <PriceSentence id="product-upload" currency="usd">
        {(price) => `The price is ${price}.`}
      </PriceSentence>
    </p>
  ),
  form: "sample-file",
  service: { id: "product-upload", name: "Shopify product upload and data entry", area: "United States and United Kingdom", currency: "usd" },
  glance: {
    title: "At a glance",
    rows: [
      { label: "For", value: "Shopify stores with products to add or clean up" },
      { label: "You send", value: "A sheet and links to the images" },
      { label: "We return", value: "Draft products you can check before they go live" },
      { label: "First step", value: "A sample of 5 to 10 products" },
    ],
  },
  blocks: [
    {
      kind: "scope",
      heading: "What the upload covers",
      included: [
        "Names, descriptions, prices and stock from your file",
        "Options such as size and color, set up as variants",
        "Images matched to the right product and variant",
        "Product type, tags, vendor and collections",
        "SKU and barcode fields, if you have them",
        "A list of rows with missing or odd data",
      ],
      excluded: [
        "Writing new product descriptions",
        "SEO titles and descriptions, which are an extra",
        "Photo editing and background removal",
        "Copying products from a store you do not own",
        "Live stock links with your supplier",
        "Theme or design changes",
      ],
    },
    {
      kind: "table",
      heading: "What your file should contain",
      intro: "These are the columns we ask for. A messy sheet is fine, as long as the facts are in it somewhere.",
      head: ["Column", "Example", "Needed?"],
      rows: [
        ["Product name", "Oak side table", "Yes"],
        ["Description", "Solid oak, oiled finish, flat packed", "Yes"],
        ["Price", "149.00", "Yes"],
        ["Option name and value", "Size: Small", "If the product has options"],
        ["SKU", "OST-S-01", "Helpful"],
        ["Stock", "24", "If you track stock"],
        ["Weight", "8.5 kg", "If shipping depends on it"],
        ["Image links", "One link per image, in order", "Yes"],
        ["Collection", "Side tables", "Helpful"],
      ],
      after: <p>The values above are made up to show the format.</p>,
    },
    {
      kind: "steps",
      heading: "How an upload runs",
      intro: "The time depends on the number of products and the state of the file. We give you a date after the sample.",
      steps: [
        { when: "Step 1", title: "Send a sample", text: "Share 5 to 10 products, and include the most awkward ones. We tell you what is missing and what it costs." },
        { when: "Step 2", title: "We build a test batch", text: "The sample goes into your store as drafts. Shoppers cannot see them." },
        { when: "Step 3", title: "You check it", text: "Look at options, images and prices. Changes at this stage take minutes." },
        { when: "Step 4", title: "Full import", text: "We format the rest the same way and import it in batches, so an error stays small." },
        { when: "Step 5", title: "Final check", text: "We compare the number of products, variants and images in the store with your file and send you the result." },
      ],
    },
    {
      kind: "table",
      heading: "Errors we look for",
      head: ["Error", "What it causes"],
      rows: [
        ["Two rows with the same handle", "One product overwrites the other"],
        ["Options spelled two ways, such as “Grey” and “grey”", "Shoppers see the same choice twice"],
        ["Image links that need a login", "Products arrive with no pictures"],
        ["Prices with currency signs or commas", "The import fails or changes the number"],
        ["Old products missing from the file", "Nobody notices until a customer asks"],
        ["An address changed on an existing product", "Old links break unless there is a redirect"],
      ],
    },
    {
      kind: "prose",
      heading: "Add SEO while the file is open",
      body: (
        <>
          <p>
            The cheapest time to fix titles is before the import. If you add this option, we write a search title and a short description for each product
            and give each image a useful description.
          </p>
          <p>
            We also check whether your collections match the way people search. If the range is large, read about our{" "}
            <a href="/services/shopify-seo/">Shopify SEO service</a> before you decide on the structure.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Keep your store safe",
      body: (
        <>
          <p>Give us a collaborator account with access to products only. We do not need your orders, customers or payment settings for this job.</p>
          <p>
            Before a large import, we export your current products so there is a copy to go back to. New products stay as drafts until you publish them.
            Close our access when the work is done.
          </p>
        </>
      ),
    },
    {
      kind: "prices",
      heading: "Product upload price",
      intro: "A simple product has one price and no options. Products with many variants, or a file that needs repair, take longer. We quote those after we see the sample.",
      ids: ["product-upload"],
      currency: "both",
    },
    { kind: "proof", heading: "Client reviews", samples: ["store-review"] },
    {
      kind: "faq",
      heading: "Questions about product upload",
      items: [q.uploadCost, q.uploadFile, q.uploadErrors, q.uploadTitles, q.uploadPrivacy, q.whoWorks],
    },
  ],
};
