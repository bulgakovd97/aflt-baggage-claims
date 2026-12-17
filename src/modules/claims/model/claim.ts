export type ClaimStatus = 'new' | 'in_progress';

export type ClaimsFilter = 'all' | ClaimStatus;

export interface Claim {
  id: string;
  title: string;
  status: ClaimStatus;
}

export const CLAIM_STATUS_LABELS: Record<ClaimStatus, string> = {
  new: 'Новое',
  in_progress: 'В работе',
};

export const CLAIMS_FILTERS: ReadonlyArray<{
  value: ClaimsFilter;
  label: string;
}> = [
  { value: 'all', label: 'Все' },
  { value: 'new', label: 'Новые' },
  { value: 'in_progress', label: 'В работе' },
];
