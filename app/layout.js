import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "en · y — Pronoms Pratique",
  description: "AI-evaluated French pronoun drills",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#faf9f6" }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
