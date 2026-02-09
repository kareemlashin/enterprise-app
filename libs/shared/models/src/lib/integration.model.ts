export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: IntegrationCategory;
  connected: boolean;
  connectedAt?: string;
  status: 'active' | 'inactive' | 'error';
}

export type IntegrationCategory = 'communication' | 'development' | 'analytics' | 'storage' | 'productivity';
