import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kai Jun Tay — Systems Engineer & Builder",
  description: "Systems engineering, car projects, things from the kitchen, and side projects by Kai Jun Tay.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
