import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

interface KPIData {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

interface PageData {
  path: string;
  views: number;
  uniqueVisitors: number;
  bounceRate: string;
}

@Component({
  selector: 'app-feature-analytics',
  standalone: true,
  imports: [],
  templateUrl: './feature-analytics.html',
  styleUrl: './feature-analytics.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureAnalytics {
  readonly selectedRange = signal('30d');

  readonly kpis = signal<KPIData[]>([
    { label: 'Revenue', value: '$148,200', change: '+12.5%', isPositive: true },
    { label: 'Users', value: '2,847', change: '+8.2%', isPositive: true },
    { label: 'Conversion', value: '3.24%', change: '-0.5%', isPositive: false },
    { label: 'Avg. Session', value: '4m 32s', change: '+15.3%', isPositive: true },
  ]);

  readonly chartData = signal([65, 45, 80, 55, 70, 90, 75]);

  readonly topPages = signal<PageData[]>([
    { path: '/dashboard', views: 12453, uniqueVisitors: 8234, bounceRate: '42.3%' },
    { path: '/products', views: 9821, uniqueVisitors: 6891, bounceRate: '38.7%' },
    { path: '/pricing', views: 7654, uniqueVisitors: 5432, bounceRate: '45.1%' },
    { path: '/about', views: 5432, uniqueVisitors: 3987, bounceRate: '51.2%' },
    { path: '/contact', views: 3210, uniqueVisitors: 2456, bounceRate: '35.8%' },
  ]);

  selectRange(range: string): void {
    this.selectedRange.set(range);
  }
}
