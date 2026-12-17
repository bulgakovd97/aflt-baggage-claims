import { useCallback, useEffect, useState } from 'react';
import type { Claim, ClaimsFilter } from '../model/claim';
import type { ClaimsService } from '../api/claims-service';

export type ClaimsState =
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; data: Claim[] };

export const useClaims = (service: ClaimsService) => {
  const [filter, setFilter] = useState<ClaimsFilter>('all');
  const [state, setState] = useState<ClaimsState>({ status: 'loading' });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    service.fetchClaims(filter, controller.signal).then(
      (data) => {
        if (controller.signal.aborted) return;

        setState({ status: 'success', data });

        setSelectedId((id) =>
          id !== null && data.some((claim) => claim.id === id) ? id : null,
        );
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;

        setState({
          status: 'error',
          error: error instanceof Error ? error : new Error(String(error)),
        });
      },
    );

    return () => controller.abort();
  }, [service, filter, requestKey]);

  const changeFilter = useCallback((nextFilter: ClaimsFilter) => {
    setFilter(nextFilter);
    setState({ status: 'loading' });
    setRequestKey((key) => key + 1);
  }, []);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setRequestKey((key) => key + 1);
  }, []);

  const selectedClaim =
    state.status === 'success'
      ? (state.data.find((claim) => claim.id === selectedId) ?? null)
      : null;

  return {
    state,
    filter,
    changeFilter,
    retry,
    selectedClaim,
    select: setSelectedId,
  };
};
