import { Helmet } from 'react-helmet-async';
import { SearchX } from 'lucide-react';
import { seoContent } from '../data/content';
import { Button, Section } from '../components/ui';

export function NotFound() {
  return (
    <>
      <Helmet>
        <title>{seoContent.notFound.title}</title>
        <meta name="description" content={seoContent.notFound.description} />
      </Helmet>

      <Section bg="page" className="flex min-h-[calc(100vh-12rem)] items-center">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-alt text-primary">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </div>

          <p className="font-heading text-6xl font-bold tracking-tight text-primary sm:text-7xl">
            404
          </p>

          <h1 className="mt-4 font-heading text-2xl font-bold text-ink sm:text-3xl">
            Page not found
          </h1>

          <p className="mt-3 text-base leading-relaxed text-body">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-8">
            <Button variant="filled" href="/">
              Back to home
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

export default NotFound;
