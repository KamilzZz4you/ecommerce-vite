import { Link } from 'react-router-dom';

import { paths } from '@/app/routes/paths';
import { PageShell } from '@/shared/components/PageShell';

export function NotFoundPage() {
  return (
    <PageShell title="Page not found">
      <Link to={paths.home}>Back to home</Link>
    </PageShell>
  );
}

