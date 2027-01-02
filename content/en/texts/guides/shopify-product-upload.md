---
status: live
topic: shopify
title: Shopify Product Upload by CSV: Step by Step
description: How to import products to Shopify with a CSV file: columns, variants, pictures, a safe test and the five mistakes that break most imports.
reviewed: 2027-01-01
h1: How to upload products to Shopify in bulk
sources:
- Shopify help: using CSV files to import and export products | https://help.shopify.com/en/manual/products/import-export/using-csv
related:
- /tools/templates/
- /services/shopify-product-upload/
- /guides/shopify-collection-page-seo/
---
Export one product from your store first and use that file as your pattern. Fill in your products, import two as drafts, check them on the site and then import the rest. Keep an export as a backup.

## The steps

1. Make one product by hand with two variants and a picture
2. Export it as CSV. Now you have the right columns for your store
3. Fill in the file, one line per variant
4. Save it as CSV with UTF-8, so accents survive
5. Set the Status column to draft and import two products. Without that column, Shopify publishes them at once
6. Check title, price, variants, pictures and stock on the site
7. Export everything you have as a backup
8. Import the rest

Our [free sample sheet](/tools/templates/) shows one product with two colors.

## How variants work

Each variant has its own line with the same handle. The title, text and brand go only on the first line. A third color is a third line with the same handle and another option value.

## Pictures

Shopify reads pictures from a public address. It cannot read files on your computer. Upload them to Shopify Files or another open place first, and put the address in the sheet. Folders that need a login do not work.

## Five mistakes that break imports

- **The same handle for two products.** They merge into one
- **Changing handles of old products.** You get copies, and old links break
- **Overwrite switched on by accident.** Empty cells can delete what you had
- **Excel changing numbers.** Long barcodes turn into 1.2E+12. Set the column to text
- **Prices with a currency sign or comma.** Use 49.00

## After the import

Put the products in collections, check the search titles, test one order and look at two products on a phone.

## Common questions

### How big can the file be?
Keep each file small, for example 500 products. A problem is then easier to find, and you can repeat one part instead of all.

### Can I update only prices?
Yes. Use an export, keep the needed columns and change the price. Test with one product, because empty columns can remove data.

### Can I import reviews the same way?
No. Reviews belong to a review app, which has its own import. Import only real ones.
