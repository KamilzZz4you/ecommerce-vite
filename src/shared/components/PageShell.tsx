import { type PropsWithChildren } from 'react';

type PageShellProps = PropsWithChildren<{
  title: string;
  description?: string;
}>;

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <section className="page-shell">
      <header className="page-shell__header">
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </header>
      {children}
    </section>
  );
}

