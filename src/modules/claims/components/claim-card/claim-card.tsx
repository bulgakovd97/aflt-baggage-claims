import type { ReactNode } from 'react';
import type { Claim } from '../../model/claim';
import styles from './claim-card.module.css';
import { ClaimStatusBadge } from '../claim-status-badge/claim-status-badge';

type ClaimCardProps = {
  claim: Claim;
};

export const ClaimCard = (props: ClaimCardProps): ReactNode => {
  const { claim } = props;

  const titleId = `claim-card-title-${claim.id}`;

  return (
    <section className={styles.card} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        Обращение {claim.id}
      </h2>
      <dl className={styles.details}>
        <dt>ID</dt>
        <dd>{claim.id}</dd>
        <dt>Тема</dt>
        <dd>{claim.title}</dd>
        <dt>Статус</dt>
        <dd>
          <ClaimStatusBadge status={claim.status} />
        </dd>
      </dl>
    </section>
  );
};
