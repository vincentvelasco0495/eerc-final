import { SiteMeta, HOME_TITLE, HOME_DESCRIPTION } from 'src/components/seo/site-meta';

import { HomeV2View } from 'src/sections/home-v2';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <SiteMeta title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" />

      <HomeV2View />
    </>
  );
}
