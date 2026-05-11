import { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { memo, PropsWithChildren } from "react";

import { HomepageMeta } from "../../data/dataDef";

function absoluteFromSite(siteUrl: string, pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteUrl}${path}`;
}

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(
  ({
    children,
    title,
    description,
    ogImageUrl,
    twitterCardType = "summary_large_image",
    twitterTitle,
    twitterDescription,
    twitterImageUrl,
    twitterSite,
    twitterCreator,
  }) => {
    const { asPath: pathname } = useRouter();
    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
    ).replace(/\/$/, "");
    const absoluteUrl = `${siteUrl}${pathname}`;
    const defaultOgImage = "/icon-512.png";
    const absoluteOgImage = absoluteFromSite(
      siteUrl,
      ogImageUrl ?? defaultOgImage,
    );
    const absoluteTwitterImage = absoluteFromSite(
      siteUrl,
      twitterImageUrl ?? ogImageUrl ?? defaultOgImage,
    );

    return (
      <>
        <Head>
          <title>{title}</title>
          <meta content={description} name="description" />

          <link href={absoluteUrl} key="canonical" rel="canonical" />

          <link href="/favicon.ico" rel="icon" sizes="any" />
          <link href="/icon.svg" rel="icon" type="image/svg+xml" />
          <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
          <link href="/site.webmanifest" rel="manifest" />

          {/* Open Graph : https://ogp.me/ */}
          <meta content="website" property="og:type" />
          <meta content={title} property="og:title" />
          <meta content={description} property="og:description" />
          <meta content={absoluteUrl} property="og:url" />
          <meta content={absoluteOgImage} property="og:image" />

          {/* Twitter: https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup */}
          <meta content={twitterCardType} name="twitter:card" />
          <meta content={twitterTitle ?? title} name="twitter:title" />
          <meta
            content={twitterDescription ?? description}
            name="twitter:description"
          />
          <meta content={absoluteTwitterImage} name="twitter:image" />
          {twitterSite ? (
            <meta content={twitterSite} name="twitter:site" />
          ) : null}
          {twitterCreator ? (
            <meta content={twitterCreator} name="twitter:creator" />
          ) : null}
        </Head>
        {children}
      </>
    );
  },
);

Page.displayName = "Page";
export default Page;
