import { AuthResponse } from '@enterprise/shared/models';
import { MOCK_USERS } from './users.mock';

export const MOCK_AUTH_RESPONSE: AuthResponse = {
  user: MOCK_USERS[0],
  tokens: {
    accessToken: 'mock-at-example',
    refreshToken: 'mock-rt-example',
    expiresIn: 3600,
  },
};
