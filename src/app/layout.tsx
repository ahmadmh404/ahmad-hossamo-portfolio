import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { buildProfileVariantScript } from "@/lib/profile-variant";
import { defaultProfilePositioning, profileVariantOptions } from "@/data";
import { ProfileVariantProvider } from "@/components/shell/profile-variant-provider";

const PROFILE_VARIANT_SCRIPT = buildProfileVariantScript(
  profileVariantOptions.map((option) => option.id),
  defaultProfilePositioning,
);

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Ahmad Hossamo",
  description:
    "Full-Stack Software Engineer with AI integration where it helps. Engineering portfolio of Ahmad Hossamo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${jetBrainsMono.variable} bg-background`}
    >
      <head>
        {/* Pre-paint variant selection (spec 0005 AC-1): reads ?profile= and
            sets data-active-variant on <html> before the CSS hides either
            wrapper, so the view is right on first paint with no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: PROFILE_VARIANT_SCRIPT,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ProfileVariantProvider
          options={profileVariantOptions}
          defaultVariant={defaultProfilePositioning}
        >
          {children}
        </ProfileVariantProvider>
      </body>
    </html>
  );
}
