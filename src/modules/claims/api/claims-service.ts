import type { Claim, ClaimsFilter } from '../model/claim';

export interface ClaimsService {
  fetchClaims: (filter: ClaimsFilter, signal?: AbortSignal) => Promise<Claim[]>;
}
