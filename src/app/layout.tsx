import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Ahamed Jaafri A | AI Engineer & Full Stack Developer",
  description: "B.Tech in Artificial Intelligence & Data Science (2022-2026). Specializing in AI Agent Development, RAG systems, Full Stack engineering, and Data Analytics.",
  keywords: "Syed Ahamed Jaafri A, Syed Ahamed Jaafri, AI Engineer, AI Agent Developer, Full Stack Developer, Data Analyst, Next.js, Three.js, RAG, Python, Anna University, Portfolio",
  authors: [{ name: "Syed Ahamed Jaafri A" }],
  openGraph: {
    title: "Syed Ahamed Jaafri A | AI Engineer & Full-Stack Portfolio",
    description: "Premium interactive portfolio showcasing advanced AI systems, LLM agents, Full Stack applications, and analytical dashboards.",
    type: "website",
    locale: "en_US",
    url: "https://www.linkedin.com/in/syed-ahamed-jaafri-a-27650a243",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Syed Ahamed Jaafri A",
    "jobTitle": "AI Engineer & Full Stack Developer",
    "url": "https://www.linkedin.com/in/syed-ahamed-jaafri-a-27650a243",
    "sameAs": [
      "https://www.linkedin.com/in/syed-ahamed-jaafri-a-27650a243"
    ],
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Anna University"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Data Science",
      "AI Agents",
      "Retrieval Augmented Generation (RAG)",
      "Full Stack Development",
      "Python",
      "React JS",
      "Node.js",
      "MongoDB",
      "Power BI",
      "Machine Learning"
    ]
  };

  return (
    <html lang="en" className="h-full dark antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-dark-bg text-slate-200 flex flex-col font-sans selection:bg-ai-cyan/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
