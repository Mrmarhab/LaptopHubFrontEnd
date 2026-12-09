import React from 'react';
import { ROUTE_PATHS } from '@/app/routePaths';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Card } from '@/shared/ui/Card';

export const PolicyContent: React.FC<{
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}> = ({ title, subtitle, sections }) => {
  useDocumentTitle(title);

  return (
    <PageContainer className="py-8">
      <Breadcrumbs items={[{ label: 'Home', to: ROUTE_PATHS.home }, { label: title }]} />
      <Card className="p-6 sm:p-8 max-w-4xl flex flex-col gap-6">
        <div className="pb-4 border-b border-border-subtle">
          <h1 className="text-3xl font-bold text-navy">{title}</h1>
          <p className="text-sm text-muted mt-1">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-5">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg font-bold text-navy">{s.heading}</h2>
              <p className="text-sm text-muted mt-1 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </Card>
    </PageContainer>
  );
};
