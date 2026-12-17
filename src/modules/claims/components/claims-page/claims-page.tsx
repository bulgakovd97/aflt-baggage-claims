import type { ReactNode } from 'react';

import type { ClaimsService } from '../../api/claims-service';
import { useClaims } from '../../hooks/use-claims';
import { ClaimsFilters } from '../claims-filters/claims-filters';
import { ClaimsContent } from '../claims-content/claims-content';

import styles from './claims-page.module.css';

interface ClaimsPageProps {
  service: ClaimsService;
}

export const ClaimsPage = (props: ClaimsPageProps): ReactNode => {
  const { service } = props;

  const { filter, changeFilter, state, retry, selectedClaim, select } =
    useClaims(service);

  return (
    <section className={styles.page} aria-labelledby="claims-title">
      <header className={styles.header}>
        <h1 id="claims-title">Очередь обращений по багажу</h1>
      </header>
      <ClaimsFilters value={filter} onChange={changeFilter} />
      <ClaimsContent
        state={state}
        selectedClaim={selectedClaim}
        onSelect={select}
        onRetry={retry}
      />
    </section>
  );
};
