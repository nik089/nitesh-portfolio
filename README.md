This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Portfolio analytics

1. [Create a Google Analytics 4 property and Web data stream](https://support.google.com/analytics/answer/9304153) for the deployed portfolio URL. Copy the `G-…` Measurement ID from the stream details.
2. In the stream's [Enhanced measurement settings](https://support.google.com/analytics/answer/9216061), enable **File downloads**. Turn off **Form interactions** if you only need portfolio and résumé metrics.
3. This portfolio's Vercel production build uses its configured Measurement ID by default. To use a different property or enable analytics on another host, set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the build environment and redeploy. An explicit empty or invalid override disables analytics. Vercel previews and local builds skip analytics unless given a valid override.
4. Open the deployed homepage and click either résumé button. In GA4, open **Reports → Realtime** and look for `page_view` and `file_download` under **Event count by event name**.

Use **Pages and screens** to see homepage views and **Events → file_download** to compare download clicks (**Event count**) with the number of measured users who clicked (**Total users**). Both résumé buttons point to the same PDF. The event measures clicks from the portfolio, so direct PDF visits and whether a browser finished saving the file are outside that count.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
