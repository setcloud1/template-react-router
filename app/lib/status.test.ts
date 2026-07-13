import { describe, expect, it } from 'vitest';
import { serviceStatus } from './status';

describe('serviceStatus', () => {
  it('returns the stable health payload', () => {
    expect(serviceStatus()).toEqual({ ok: true, service: 'setcloud-react-router-template' });
  });
});
