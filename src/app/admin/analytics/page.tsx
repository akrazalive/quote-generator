import { BarChart, TrendingUp, Calendar } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-1 text-gray-600">View insights and performance metrics</p>
      </div>

      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
        <BarChart className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">Analytics coming soon</h3>
        <p className="mt-2 text-gray-600">
          View detailed reports and performance analytics.
        </p>
      </div>
    </div>
  );
}