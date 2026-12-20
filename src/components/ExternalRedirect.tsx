import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * Forwards an old portfolio path to another site with the same path, query and hash (the live
 * Fitness Hub understands its old /fitness/... paths). Shows a plain link in case the redirect is blocked.
 */
export default function ExternalRedirect({ base }: { base: string }) {
  const { pathname, search, hash } = useLocation();
  const target = `${base}${pathname}${search}${hash}`;
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center" data-testid="external-redirect">
      <a href={target} className="inline-flex items-center gap-2 text-sm font-semibold text-hub-accent underline-offset-4 hover:underline">
        Opening Fitness Hub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
