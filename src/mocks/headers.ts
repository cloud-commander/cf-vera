/**
 * Mocks Cloudflare Access headers for local development.
 * These headers are automatically injected by Cloudflare in a real Zero Trust environment.
 */
export const injectMockHeaders = () => {
  if (import.meta.env.DEV) {
    console.log("🔧 Injecting Mock Zero Trust Headers");

    // Mock the JWT Assertion
    // In production, this is a signed JWT verifying the user's identity
    const mockJwt = "mock-jwt-token-for-dev-environment";

    // Store in localStorage or SessionStorage if your app reads from there,
    // but typically these are request headers.
    // Since this is a SPA, we might need an interceptor if using axios/fetch wrapper.
    // For now, we'll set them as global constants or on the window for debug visibility.

    (window as unknown as { __MOCK_UserEmail: string }).__MOCK_UserEmail =
      "dev-user@vera.com";
    (window as unknown as { __MOCK_Jwt: string }).__MOCK_Jwt = mockJwt;

    // If you are using a custom fetch wrapper, you should append these headers there.
    // Example:
    const originalFetch = window.fetch;
    window.fetch = async (input, init) => {
      const headers = new Headers(init?.headers);
      headers.set("Cf-Access-Jwt-Assertion", mockJwt);
      headers.set("Cf-Access-Authenticated-User-Email", "dev-user@vera.com");

      const newInit = { ...init, headers };
      return originalFetch(input, newInit);
    };
  }
};
