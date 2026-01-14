import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// All packages except `@mantine/hooks` require styles imports
import '@mantine/core/styles.css';
import { theme, resolver } from "./theme";

import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from '@mantine/core';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'My Mantine app',
  description: 'I have followed setup instructions carefully',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider theme={theme} cssVariablesResolver={resolver} forceColorScheme="dark">{children}</MantineProvider>
      </body>
    </html>
  );
}
