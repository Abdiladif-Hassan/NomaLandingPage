import React from "react";
import Head from "next/head";

export default function SEO({
  description = "Get Your All-in-One Cloud-Powered Point Of Sale System with offline support, real time multi-device synchronization and many more",
  author = "NomaPOS | Noma Point Of Sale System | Noma POS",
  meta,
  title = "NomaPOS | Noma Point Of Sale System | Noma POS",
}) {
  const metaData = [
    {
      name: `description`,
      content: description,
    },
    {
      property: `og:title`,
      content: title,
    },
    {
      property: `og:description`,
      content: description,
    },
    {
      property: `og:type`,
      content: `website`,
    },
    {
      name: `twitter:card`,
      content: `summary`,
    },
    {
      name: `twitter:creator`,
      content: author,
    },
    {
      name: `twitter:title`,
      content: title,
    },
    {
      name: `twitter:description`,
      content: description,
    },
  ].concat(meta);
  return (
    <Head>
      <link rel="canonical" href="https://nomapos.com" />
      <title>{title}</title>
      {metaData.map(({ name, content }, i) => (
        <meta key={i} name={name} content={content} />
      ))}
    </Head>
  );
}

SEO.defaultProps = {
  lang: `en`,
  meta: [],
};
