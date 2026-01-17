import { InspectIcon, Cloud, Database } from 'lucide-react';

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
        <p className="mt-1 text-gray-600">Connect with external services</p>
      </div>

      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
        <InspectIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">Integrations coming soon</h3>
        <p className="mt-2 text-gray-600">
          Connect with Zoho CRM, Google Maps, and other services.
        </p>
      </div>
    </div>
  );
}