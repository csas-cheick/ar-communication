import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  title: "AR Communication, le Niger au cœur de nos récits",
  description:
    "Un média dédié à l’information, à la culture et aux histoires du Niger. Informer avec justesse, partager les mémoires et inspirer l’avenir.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={schibsted.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
