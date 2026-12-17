import type { ReactNode } from 'react';
import type { ClaimsService } from '../../api/claims-service';

interface ClaimsPageProps {
  service: ClaimsService;
}

export const ClaimsPage = (props: ClaimsPageProps): ReactNode => {
  const { service } = props;

  return null;
};
