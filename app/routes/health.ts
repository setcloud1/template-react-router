import { serviceStatus } from '../lib/status';

export function loader() {
  return Response.json(serviceStatus(), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
