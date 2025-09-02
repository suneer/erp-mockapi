// src/api/mock.js
import MockAdapter from 'axios-mock-adapter';
import api from './axios';

const mock = new MockAdapter(api, { delayResponse: 500 });

// Mock login endpoint
mock.onPost('/Accounts/Login').reply(config => {
  const { userName, password } = JSON.parse(config.data);
  // Accept any username/password for demo, or restrict to specific ones
  if (userName === 'testuser' && password === 'testpass') {
    return [200, { apiAuthTokens: { token: 'mock-token' } }];
  }
  return [401, { message: 'Invalid credentials' }];
});


// Mock vendors endpoint
mock.onGet('/api/Vendors').reply(200, [
  {
    id: 1,
    name: 'Acme Corp',
    code: 'ACME',
    email: 'info@acme.com',
    phone: '1234567890',
    status: true
  },
  {
    id: 2,
    name: 'Beta LLC',
    code: 'BETA',
    email: 'contact@beta.com',
    phone: '9876543210',
    status: false
  }
]);

export default mock;
