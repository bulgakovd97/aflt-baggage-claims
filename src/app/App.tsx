import {
  createMockClaimsService,
  readMockScenario,
} from '../mocks/mock-claims-service';
import { ClaimsPage } from '../modules/claims';

const claimsService = createMockClaimsService({
  scenario: readMockScenario(window.location.search),
});

export default function App() {
  return (
    <main>
      <ClaimsPage service={claimsService} />
    </main>
  );
}
