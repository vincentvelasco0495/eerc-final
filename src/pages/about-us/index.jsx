import { SiteMeta } from 'src/components/seo/site-meta';

import { AboutView } from 'src/sections/about/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <SiteMeta
        title="About EERC | Esplana Engineering Review Center"
        description="Esplana Engineering Review Center was founded by Engr. Dindo Francisco Esplana to prepare aspiring civil engineers for the board exam."
        path="/about-us"
      />

      <AboutView />
    </>
  );
}
