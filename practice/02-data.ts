
export type Status = 'PASS' | 'FAIL' | 'TODO' | 'BLOCKED';
export type TestCase = { id: string; title: string; status: Status };

export const testCases: TestCase[] = [
  { id: 'TC-01', title: 'Login with valid user', status: 'PASS' },
  { id: 'TC-02', title: 'Login with locked user', status: 'FAIL' },
  { id: 'TC-03', title: 'Add item to cart', status: 'TODO' },
  { id: 'TC-04', title: 'Checkout with empty cart', status: 'BLOCKED' },
];



