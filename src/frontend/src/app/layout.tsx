import type { Metadata } from "next";
import { Providers } from "./providers";
import "../index.css";

// Global BigInt JSON serialization override
if (typeof BigInt !== "undefined" && !BigInt.prototype.hasOwnProperty("toJSON")) {
  Object.defineProperty(BigInt.prototype, "toJSON", {
    value: function () {
      return this.toString();
    },
    writable: true,
    configurable: true,
  });
}

export const metadata: Metadata = {
  title: "INQXN - Premier Startup & Professional Network",
  description: "Connect, match, chat, trade equity, and list jobs on the next-generation professional and startup hub.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
