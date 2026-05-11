import "tailwindcss/tailwind.css";
import "../globalStyles.scss";

import type { AppProps } from "next/app";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import type { ReactElement } from "react";
import { memo } from "react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const MyApp = memo(function MyApp({
  Component,
  pageProps,
}: AppProps): ReactElement {
  return (
    <div
      className={`${plusJakarta.variable} ${syne.variable} min-h-screen font-sans`}
    >
      <Component {...pageProps} />
    </div>
  );
});

MyApp.displayName = "MyApp";

export default MyApp;
