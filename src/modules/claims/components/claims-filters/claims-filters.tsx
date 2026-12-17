import type { ReactNode } from 'react';
import { Button } from '../../../../shared/ui/button';
import { CLAIMS_FILTERS, type ClaimsFilter } from '../../model/claim';
import styles from './claims-filters.module.css';

interface ClaimsFiltersProps {
  value: ClaimsFilter;
  onChange: (filter: ClaimsFilter) => void;
}

export const ClaimsFilters = (props: ClaimsFiltersProps): ReactNode => {
  const { value, onChange } = props;

  return (
    <div role="group" aria-label="Фильтр по статусу" className={styles.filters}>
      {CLAIMS_FILTERS.map((filter) => (
        <Button
          key={filter.value}
          aria-pressed={filter.value === value}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
};
