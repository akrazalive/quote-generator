import { Plus, Search, Package, DollarSign } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Service Catalog</h1>
          <p className="mt-1 text-gray-600">Manage your services, descriptions, and pricing</p>
        </div>
        <button className="flex items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Service
        </button>
      </div>

      {/* Empty State */}
      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
        <Package className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">No services configured</h3>
        <p className="mt-2 text-gray-600">
          Add your services to start generating quotes automatically.
        </p>
        <div className="mt-6">
          <button className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Service
          </button>
        </div>
      </div>

      {/* Example Service Card (Commented out for now) */}
      {/*
      <div className="grid gap-4">
        {services.map((service) => (
          <div key={service.id} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">{service.name}</h3>
                <p className="mt-1 text-gray-600">{service.description}</p>
                <div className="mt-3 flex items-center space-x-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <DollarSign className="mr-1 h-4 w-4" />
                    Base rate: ${service.baseRate}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Package className="mr-1 h-4 w-4" />
                    Category: {service.category}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Edit
                </button>
                <button className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      */}
    </div>
  );
}