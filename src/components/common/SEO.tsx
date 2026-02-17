import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description?: string;
  name?: string;
  type?: string;
  noindex?: boolean;
  image?: string;
}

export function SEO({
  title,
  description,
  name = "Vera Financial Group",
  type = "website",
  noindex = false,
  image = "/og-image.png",
}: SEOProps) {
  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>
        {title} | {name}
      </title>
      <meta name="description" content={description} />

      {/* Social / OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {/* Robots Control (Fixing Soft 404s) */}
      {noindex && <meta name="robots" content="noindex, nofollow" />}
    </Helmet>
  );
}
