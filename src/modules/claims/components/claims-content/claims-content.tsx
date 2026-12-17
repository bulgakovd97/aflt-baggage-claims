import type { ReactNode } from 'react';

import { Button } from '../../../../shared/ui/button';
import type { ClaimsState } from '../../hooks/use-claims';
import type { Claim } from '../../model/claim';

import styles from './claims-content.module.css';
import { ClaimsList } from '../claims-list/claims-list';
import { ClaimCard } from '../claim-card/claim-card';

interface ClaimsContentProps {
  state: ClaimsState;
  selectedClaim: Claim | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
}

export const ClaimsContent = (props: ClaimsContentProps): ReactNode => {
  const { state, selectedClaim, onSelect, onRetry } = props;

  switch (state.status) {
    case 'loading':
      return (
        <p className={styles.state} role="status">
          Загружаем обращения…
        </p>
      );
    case 'error':
      return (
        <div role="alert" className={styles.error}>
          <p>Не удалось загрузить обращения.</p>
          <Button variant="primary" onClick={onRetry}>
            Повторить
          </Button>
        </div>
      );
    case 'success':
      if (state.data.length === 0) {
        return (
          <p role="status" className={styles.state}>
            Обращений нет
          </p>
        );
      }

      return (
        <div className={styles.layout} data-card-open={selectedClaim !== null}>
          <ClaimsList
            claims={state.data}
            selectedId={selectedClaim?.id ?? null}
            onSelect={onSelect}
          />
          {selectedClaim && <ClaimCard claim={selectedClaim} />}
        </div>
      );
  }
};
