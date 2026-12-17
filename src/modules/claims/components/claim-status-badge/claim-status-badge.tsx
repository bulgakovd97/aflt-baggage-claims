import type { ReactNode } from 'react';
import { CLAIM_STATUS_LABELS, type ClaimStatus } from '../../model/claim';

import styles from './claim-status-badge.module.css';

interface ClaimStatusBadgeProps {
  status: ClaimStatus;
}

export const ClaimStatusBadge = ({
  status,
}: ClaimStatusBadgeProps): ReactNode => {
  return (
    <span className={styles.badge} data-status={status}>
      {CLAIM_STATUS_LABELS[status]}
    </span>
  );
};
