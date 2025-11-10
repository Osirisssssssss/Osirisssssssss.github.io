Academic portfolio scaffold for Yugansh Kanoje. Built with Next.js App Router, Tailwind v4, and TypeScript. Includes pages for Research, Publications, CV, and Contact plus a minimal data layer.

## Getting Started

Run the development server (Windows PowerShell):

```powershell
npm install; npm run dev
```

Open http://localhost:3000 in your browser.

Pages:
- `/` — Hero + About
- `/research` — Project grid with tags
- `/publications` — Publication list
- `/cv` — Timeline placeholder + download CTA
- `/contact` — Contact form posts to `/api/contact`

Customize:
- Edit tokens in `src/app/globals.css`
- Edit header/footer in `src/components/layout/`
- Data in `src/data/projects.ts` and `src/data/publications.ts`

Deploy: push to a Git repo and connect to Vercel.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
