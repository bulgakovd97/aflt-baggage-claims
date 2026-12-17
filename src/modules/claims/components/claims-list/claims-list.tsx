import { useRef, useState, type ReactNode, type KeyboardEvent } from 'react';

import type { Claim } from '../../model/claim';
import { ClaimStatusBadge } from '../claim-status-badge/claim-status-badge';

import styles from './claims-list.module.css';

interface ClaimsListProps {
  claims: Claim[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const ClaimsList = (props: ClaimsListProps): ReactNode => {
  const { claims, selectedId, onSelect } = props;

  const [activeId, setActiveId] = useState<string | null>(selectedId);

  const itemRefs = useRef(new Map<string, HTMLLIElement>());

  const activeIndex = Math.max(
    0,
    claims.findIndex((c) => c.id === activeId),
  );

  const focusAt = (index: number) => {
    const claim = claims[index];

    if (!claim) return;

    setActiveId(claim.id);

    itemRefs.current.get(claim.id)?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLLIElement>,
    index: number,
    claim: Claim,
  ) => {
    switch (event.key) {
      case 'ArrowDown':
        focusAt(Math.min(index + 1, claims.length - 1));
        break;

      case 'ArrowUp':
        focusAt(Math.max(index - 1, 0));
        break;

      case 'Home':
        focusAt(0);
        break;

      case 'End':
        focusAt(claims.length - 1);
        break;

      case 'Enter':
      case ' ':
        onSelect(claim.id);
        break;

      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <ul role="listbox" aria-label="Очередь обращений" className={styles.list}>
      {claims.map((claim, index) => (
        <li
          key={claim.id}
          id={`claim-${claim.id}`}
          ref={(node) => {
            if (node) {
              itemRefs.current.set(claim.id, node);
            }

            return () => {
              itemRefs.current.delete(claim.id);
            };
          }}
          role="option"
          aria-selected={claim.id === selectedId}
          tabIndex={index === activeIndex ? 0 : -1}
          onClick={() => {
            setActiveId(claim.id);
            onSelect(claim.id);
          }}
          onKeyDown={(event) => handleKeyDown(event, index, claim)}
          className={styles.item}
        >
          <div className={styles.main}>
            <span className={styles.id}>{claim.id}</span>
            <span className={styles.title}>{claim.title}</span>
          </div>
          <ClaimStatusBadge status={claim.status} />
        </li>
      ))}
    </ul>
  );
};
