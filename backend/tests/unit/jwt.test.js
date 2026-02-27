import { signAccessToken, verifyAccessToken } from '../../src/utils/jwt.js';

describe('jwt utils', () => {
  it('should sign and verify a token', () => {
    const token = signAccessToken({ sub: 'abc-123' });
    const decoded = verifyAccessToken(token);
    expect(decoded.sub).toBe('abc-123');
  });
});
