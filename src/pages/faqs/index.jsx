import { SiteMeta } from 'src/components/seo/site-meta';

import { FaqsView } from 'src/sections/faqs/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <SiteMeta
        title="FAQs | Esplana Engineering Review Center"
        description="Answers about Esplana Engineering Review Center programs, enrollment, and civil engineering board review."
        path="/faqs"
      />

      <FaqsView />
    </>
  );
}
