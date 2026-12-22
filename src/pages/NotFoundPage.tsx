import { ArrowLeft } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { RouterLinkButton } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <Badge variant="violet">404 · Page Not Found</Badge>
      <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm text-slate-400 sm:text-base">
        Use the navigation bar above or return to the home page to explore the portfolio.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <RouterLinkButton to="/" variant="primary" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </RouterLinkButton>
        <RouterLinkButton to="/projects" variant="secondary" size="md">
          <span>View Projects</span>
        </RouterLinkButton>
      </div>
    </div>
  );
}
