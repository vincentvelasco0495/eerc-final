const SITE_ORIGIN = 'https://eerclearningcenter.com';
const SHARE_IMAGE = `${SITE_ORIGIN}/logo/eerc-icon-192.png`;

export const HOME_TITLE = 'EERC | Civil Engineering Board Review';
export const HOME_DESCRIPTION =
  'Esplana Engineering Review Center (EERC) prepares civil engineers for the licensure exam with lessons and review programs in Manila, Baguio, and Legazpi.';

export function SiteMeta({ title, description, path = '/' }) {
  const url = `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={SHARE_IMAGE} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SHARE_IMAGE} />
    </>
  );
}
