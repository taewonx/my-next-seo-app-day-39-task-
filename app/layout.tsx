export const metadata = {
  title: "My Next.js App",
  description: "Next.js와 TypeScript, SEO 기초 실습",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

