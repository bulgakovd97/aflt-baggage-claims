import type { Claim, ClaimsFilter, ClaimsService } from '../modules/claims';

export const MOCK_CLAIMS: Claim[] = [
  { id: 'BAG-101', title: 'Чемодан не выдан после прилёта', status: 'new' },
  {
    id: 'BAG-102',
    title: 'Уточнить адрес доставки найденного багажа',
    status: 'in_progress',
  },
  {
    id: 'BAG-103',
    title: 'Проверить обращение о повреждении чемодана',
    status: 'in_progress',
  },
];

export const MOCK_DELAYS: Record<ClaimsFilter, number> = {
  all: 300,
  new: 800,
  in_progress: 100,
};

export type MockScenario = 'empty' | 'error-once';

interface MockOptions {
  scenario?: MockScenario | null;
  delays?: Record<ClaimsFilter, number>;
}

export const createMockClaimsService = ({
  scenario = null,
  delays = MOCK_DELAYS,
}: MockOptions = {}): ClaimsService => {
  let shouldFail = scenario === 'error-once';

  return {
    fetchClaims: (filter, signal) =>
      new Promise<Claim[]>((resolve, reject) => {
        const timer = setTimeout(() => {
          if (shouldFail) {
            shouldFail = false;
            reject(new Error('Сервис обращений недоступен'));
            return;
          }

          if (scenario === 'empty') {
            resolve([]);
            return;
          }

          resolve(
            MOCK_CLAIMS.filter(
              (claim) => filter === 'all' || claim.status === filter,
            ).map((claim) => ({ ...claim })),
          );
        }, delays[filter]);

        signal?.addEventListener(
          'abort',
          () => {
            clearTimeout(timer);
            reject(signal.reason);
          },
          { once: true },
        );
      }),
  };
};

export const readMockScenario = (search: string): MockScenario | null => {
  const value = new URLSearchParams(search).get('scenario');
  return value === 'empty' || value === 'error-once' ? value : null;
};
