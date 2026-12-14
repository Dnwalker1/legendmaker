import { createHttpApi } from './http';
import { createMockApi } from './mock';
import type { DesignApi } from './types';

export * from './types';

// Set EXPO_PUBLIC_API_BASE_URL (https://www.goodwookie.com) to use the real
// website backend, and EXPO_PUBLIC_DESIGN_APP_KEY to the DESIGN_APP_KEY secret
// in Wix. Without a base URL the app runs on the built-in mock, which takes
// fake orders. Store and tester builds must never do that, so the root layout
// shows a stop screen instead when usingMockApi is true outside development.
const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const appKey = process.env.EXPO_PUBLIC_DESIGN_APP_KEY;

export const usingMockApi = !baseUrl;
export const api: DesignApi = baseUrl ? createHttpApi(baseUrl, appKey) : createMockApi();
export { MOCK_CHECKOUT_URL } from './mock';
