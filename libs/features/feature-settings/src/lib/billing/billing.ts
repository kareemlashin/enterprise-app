import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonComponent } from '@enterprise/design-system';

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  current: boolean;
  popular: boolean;
}

interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'paid' | 'pending' | 'failed';
  downloadUrl: string;
}

@Component({
  selector: 'app-billing-page',
  imports: [RouterLink, RouterLinkActive, ButtonComponent],
  templateUrl: './billing.html',
  styleUrl: './billing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingPage {
  currentPlan = signal<Plan>({
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: 'month',
    description: 'Perfect for growing teams',
    features: [
      'Up to 50 team members',
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
    ],
    current: true,
    popular: true,
  });

  availablePlans = signal<Plan[]>([
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'month',
      description: 'For individuals and small teams',
      features: [
        'Up to 5 team members',
        '10 projects',
        'Basic analytics',
        'Email support',
        'Community access',
      ],
      current: false,
      popular: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29',
      period: 'month',
      description: 'Perfect for growing teams',
      features: [
        'Up to 50 team members',
        'Unlimited projects',
        'Advanced analytics',
        'Priority support',
        'Custom integrations',
        'API access',
      ],
      current: true,
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organizations',
      features: [
        'Unlimited team members',
        'Unlimited projects',
        'Advanced analytics',
        'Dedicated support',
        'Custom integrations',
        'API access',
        'SLA guarantee',
        'Custom contracts',
      ],
      current: false,
      popular: false,
    },
  ]);

  invoices = signal<Invoice[]>([
    {
      id: 'INV-2024-001',
      date: 'Feb 1, 2024',
      amount: '$29.00',
      status: 'paid',
      downloadUrl: '#',
    },
    {
      id: 'INV-2024-002',
      date: 'Jan 1, 2024',
      amount: '$29.00',
      status: 'paid',
      downloadUrl: '#',
    },
    {
      id: 'INV-2023-012',
      date: 'Dec 1, 2023',
      amount: '$29.00',
      status: 'paid',
      downloadUrl: '#',
    },
    {
      id: 'INV-2023-011',
      date: 'Nov 1, 2023',
      amount: '$29.00',
      status: 'paid',
      downloadUrl: '#',
    },
  ]);

  paymentMethod = signal({
    type: 'Visa',
    last4: '4242',
    expiry: '12/2025',
  });

  selectPlan(planId: string): void {
    console.log('Selecting plan:', planId);
  }

  updatePaymentMethod(): void {
    console.log('Updating payment method');
  }

  downloadInvoice(invoice: Invoice): void {
    console.log('Downloading invoice:', invoice.id);
  }

  cancelSubscription(): void {
    console.log('Canceling subscription');
  }
}
