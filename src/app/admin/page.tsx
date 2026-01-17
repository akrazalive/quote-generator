import { 
  FileText, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import Link from 'next/link';

import { useState, useEffect } from 'react';

interface DashboardProps {
  user?: {
    id: string;
    email: string;
    name: string | null;
    companyName: string | null;
  };
}

export default function AdminDashboard({ user }: DashboardProps) {



  const stats = [
    {
      name: 'Total Quotes',
      value: '142',
      change: '+12.5%',
      changeType: 'increase',
      icon: FileText,
      color: 'bg-blue-500',
      href: '/admin/quotes'
    },
    {
      name: 'Revenue',
      value: '$28,450',
      change: '+8.2%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-green-500',
      href: '#'
    },
    {
      name: 'Active Clients',
      value: '42',
      change: '+3',
      changeType: 'increase',
      icon: Users,
      color: 'bg-purple-500',
      href: '/admin/team'
    },
    {
      name: 'Conversion Rate',
      value: '68%',
      change: '-2.1%',
      changeType: 'decrease',
      icon: TrendingUp,
      color: 'bg-amber-500',
      href: '#'
    },
  ];

  const recentQuotes = [
    { id: 'QT-001', client: 'John Smith', amount: '$2,850', status: 'Accepted', date: '2 hours ago' },
    { id: 'QT-002', client: 'Acme Corp', amount: '$5,200', status: 'Pending', date: '4 hours ago' },
    { id: 'QT-003', client: 'Sarah Johnson', amount: '$1,250', status: 'Draft', date: '1 day ago' },
    { id: 'QT-004', client: 'Global Tech', amount: '$12,500', status: 'Accepted', date: '2 days ago' },
    { id: 'QT-005', client: 'Mike Wilson', amount: '$3,450', status: 'Expired', date: '3 days ago' },
  ];

  const quickActions = [
    { title: 'Create New Quote', description: 'Generate a new quote', href: '/quotes/new', icon: FileText },
    { title: 'Add Service', description: 'Add to service catalog', href: '/admin/services', icon: DollarSign },
    { title: 'View Reports', description: 'Analytics dashboard', href: '/admin/analytics', icon: TrendingUp },
    { title: 'Team Settings', description: 'Manage users', href: '/admin/team', icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Welcome back, {user?.name || user?.companyName || 'Admin'}!</h2>
            <p className="mt-2 text-blue-100">
              You have 3 new quotes and 2 pending actions today.
            </p>
          </div>
          <Link
            href="/quotes/new"
            className="rounded-lg bg-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/30 transition-colors"
          >
            Create Quote
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-300"
            >
              <div className="flex items-center justify-between">
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                  stat.changeType === 'increase' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {stat.changeType === 'increase' ? (
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="mr-1 h-3 w-3" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Quotes */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Quotes</h3>
              <Link 
                href="/admin/quotes" 
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                View all
              </Link>
            </div>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quote ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentQuotes.map((quote) => (
                    <tr key={quote.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-4">
                        <Link href={`/quotes/${quote.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-700">
                          {quote.id}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-900">
                        {quote.client}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">
                        {quote.amount}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          quote.status === 'Accepted' 
                            ? 'bg-green-100 text-green-800' 
                            : quote.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : quote.status === 'Draft'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {quote.status === 'Accepted' && <CheckCircle className="mr-1 h-3 w-3" />}
                          {quote.status === 'Expired' && <XCircle className="mr-1 h-3 w-3" />}
                          {quote.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                        {quote.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
            <div className="space-y-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="flex items-center rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 group-hover:bg-blue-200">
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-900">{action.title}</p>
                      <p className="text-sm text-gray-500">{action.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* System Status */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-4">System Status</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">API Services</span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    <div className="mr-1 h-2 w-2 rounded-full bg-green-500"></div>
                    Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">PDF Generation</span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    <div className="mr-1 h-2 w-2 rounded-full bg-green-500"></div>
                    Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Image Fetching</span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    <div className="mr-1 h-2 w-2 rounded-full bg-green-500"></div>
                    Operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}