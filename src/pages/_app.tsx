import "tailwindcss/tailwind.css";
import "../globalStyles.scss";

import type { AppProps } from "next/app";
import type { ReactElement } from "react";
import { memo } from "react";

const MyApp = memo(function MyApp({
  Component,
  pageProps,
}: AppProps): ReactElement {
  return (
    <>
      <Component {...pageProps} />
    </>
  );
});

MyApp.displayName = "MyApp";

export default MyApp;
