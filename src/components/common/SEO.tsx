import { Helmet } from 'react-helmet-async';
import { personalInfo } from '../../data/resumeData';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
}

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://poojitha-portfolio.netlify.app';

export default function SEO({
  title = `${personalInfo.name} | ${personalInfo.title}`,
  description = personalInfo.tagline,
  path = '/',
}: SEOProps) {
  const url = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}/og-image.png`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={`${personalInfo.name} Portfolio`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <meta name="author" content={personalInfo.name} />
      <meta
        name="keywords"
        content="Siripuram Poojitha, software engineer portfolio, computer science student, Python developer, BVRIT, developer portfolio"
      />
    </Helmet>
  );
}
