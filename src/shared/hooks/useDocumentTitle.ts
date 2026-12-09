import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title.includes('LapTopHub') ? title : `${title} — LapTopHub`;
  }, [title]);
}
