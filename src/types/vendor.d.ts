// Type declaration stubs for optional dependencies.
// These prevent TypeScript errors for packages that are dynamically imported
// and may not be installed until the integration phase.

declare module 'react-native-purchases' {
  interface PurchasesConfig {
    apiKey: string;
  }

  interface CustomerInfo {
    entitlements: {
      active: Record<string, { isActive: boolean; expirationDate: string | null }>;
    };
  }

  const Purchases: {
    configure(config: PurchasesConfig): void;
    logIn(userId: string): Promise<{ customerInfo: CustomerInfo }>;
    logOut(): Promise<CustomerInfo>;
    getCustomerInfo(): Promise<CustomerInfo>;
    getOfferings(): Promise<unknown>;
  };

  export default Purchases;
}
