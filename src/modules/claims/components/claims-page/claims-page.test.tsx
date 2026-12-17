import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import type { Claim, ClaimsFilter, ClaimsService } from '../..';
import { ClaimsPage } from './claims-page';
import {
  createMockClaimsService,
  MOCK_CLAIMS,
} from '../../../../mocks/mock-claims-service';

const NO_DELAY: Record<ClaimsFilter, number> = {
  all: 0,
  new: 0,
  in_progress: 0,
};

const filterByStatus = (status: Claim['status']) =>
  MOCK_CLAIMS.filter((claim) => claim.status === status);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getIds = () =>
  screen
    .getAllByRole('option')
    .map((option) => option.textContent?.match(/BAG-\d+/)?.[0]);

type Reply = { delay: number; data?: Claim[]; error?: Error };

const createFakeService = (
  replies: Record<ClaimsFilter, Reply>,
): ClaimsService => ({
  fetchClaims: (filter) =>
    new Promise((resolve, reject) => {
      const { delay, data = [], error } = replies[filter];
      setTimeout(() => (error ? reject(error) : resolve(data)), delay);
    }),
});

const renderPage = (service: ClaimsService) => {
  const user = userEvent.setup();
  render(<ClaimsPage service={service} />);
  return { user };
};

describe('ClaimsPage: гонки ответов', () => {
  const switchFilterInProgress = async (
    user: ReturnType<typeof userEvent.setup>,
  ) => {
    await screen.findByRole('listbox');
    await user.click(screen.getByRole('button', { name: 'Новые' }));
    await wait(50);
    await user.click(screen.getByRole('button', { name: 'В работе' }));
    await wait(900);
  };

  it('запоздавший успешый ответ не перезаписывает результат последнего запроса', async () => {
    const { user } = renderPage(
      createFakeService({
        all: { delay: 0, data: MOCK_CLAIMS },
        new: { delay: 800, data: filterByStatus('new') },
        in_progress: { delay: 100, data: filterByStatus('in_progress') },
      }),
    );

    await switchFilterInProgress(user);

    expect(getIds()).toEqual(['BAG-102', 'BAG-103']);
    expect(screen.getByRole('button', { name: 'В работе' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('запоздавшая ошибка не показывается поверх результата последнего запроса', async () => {
    const { user } = renderPage(
      createFakeService({
        all: { delay: 0, data: MOCK_CLAIMS },
        new: { delay: 800, error: new Error('timeout') },
        in_progress: { delay: 100, data: filterByStatus('in_progress') },
      }),
    );

    await switchFilterInProgress(user);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(getIds()).toEqual(['BAG-102', 'BAG-103']);
  });
});

describe('ClaimsPage: состояния', () => {
  it('после ошибки повторяет запрос по текущему фильтру', async () => {
    const requested: ClaimsFilter[] = [];

    let failNew = true;

    const service: ClaimsService = {
      fetchClaims: async (filter) => {
        requested.push(filter);

        if (filter === 'new' && failNew) {
          failNew = false;
          throw new Error('Сервис недоступен');
        }

        return filter === 'all' ? MOCK_CLAIMS : filterByStatus(filter);
      },
    };

    const { user } = renderPage(service);

    await screen.findByRole('listbox');
    await user.click(screen.getByRole('button', { name: 'Новые' }));
    await user.click(await screen.findByRole('button', { name: 'Повторить' }));

    await screen.findByRole('listbox');

    expect(getIds()).toEqual(['BAG-101']);
    expect(requested).toEqual(['all', 'new', 'new']);
  });

  it('показывает пустую выдачу', async () => {
    renderPage(
      createMockClaimsService({ scenario: 'empty', delays: NO_DELAY }),
    );

    expect(await screen.findByText('Обращений нет')).toBeInTheDocument();
  });

  it('выбор с клавиатуры показывает детали обращения, а ответ без выбранной записи их очищает', async () => {
    const { user } = renderPage(createMockClaimsService({ delays: NO_DELAY }));

    await screen.findByRole('listbox');
    await user.tab(); // all
    await user.tab(); // new
    await user.tab(); // in_progress
    await user.tab(); // claims list
    expect(screen.getAllByRole('option')[0]).toHaveFocus();

    await user.keyboard('{ArrowDown}{Enter}');
    expect(
      screen.getByRole('region', { name: 'Обращение BAG-102' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Новые' }));
    await screen.findByRole('listbox');

    expect(
      screen.queryByRole('region', { name: /Обращение/ }),
    ).not.toBeInTheDocument();
  });
});
