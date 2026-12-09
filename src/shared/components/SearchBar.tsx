import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';

export const SearchBar: React.FC<{ placeholder?: string }> = ({
  placeholder = 'Search by model, brand, processor, or RAM...',
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') || '');
  const debounced = useDebouncedValue(value, 300);

  useEffect(() => {
    setValue(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    if (debounced.trim() && window.location.pathname === ROUTE_PATHS.products) {
      const next = new URLSearchParams(searchParams);
      next.set('q', debounced.trim());
      next.delete('page');
      navigate(`${ROUTE_PATHS.products}?${next.toString()}`, { replace: true });
    }
  }, [debounced, navigate, searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (value.trim()) next.set('q', value.trim());
    navigate(`${ROUTE_PATHS.products}${next.toString() ? `?${next.toString()}` : ''}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label className="relative flex items-center w-full">
        <span className="sr-only">Search laptops</span>
        <Search className="w-5 h-5 text-muted absolute left-3 pointer-events-none" aria-hidden="true" />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-navy placeholder:text-muted text-sm focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
      </label>
    </form>
  );
};
