import { SiteMeta } from 'src/components/seo/site-meta';

import { ContactView } from 'src/sections/contact/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <SiteMeta
        title="Contact EERC | Manila, Baguio, and Legazpi"
        description="Contact Esplana Engineering Review Center in Manila, Baguio, or Legazpi. Call 0936 499 9263 or email eercinstructor@gmail.com."
        path="/contact-us"
      />

      <ContactView />
    </>
  );
}
