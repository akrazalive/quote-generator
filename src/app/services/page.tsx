// app/services/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, ChevronRight, DollarSign, Clock, Check } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  services: Service[];
}

interface Service {
  id: string;
  name: string;
  description?: string;
  basePrice: number;
  unitType?: string;
  estimatedTime?: string;
  categoryId: string;
}

export default function ServicesPage() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/service-categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getFilteredServices = () => {
    if (selectedCategory === 'all') {
      return categories.flatMap(cat => cat.services);
    }
    
    const category = categories.find(cat => cat.id === selectedCategory);
    return category?.services || [];
  };

  const filteredServices = getFilteredServices();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-gray-100 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />
      <div className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-light text-gray-900">Our Services</h1>
            <p className="text-gray-600 mt-2">
              Professional services for your needs
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-gray-400"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Navigation */}
      <div className="border-b bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto py-3 gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-md whitespace-nowrap text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Services
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-md whitespace-nowrap text-sm font-medium transition-colors flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
                <span className="text-xs opacity-75">({category.services.length})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Selected Category Info */}
        {selectedCategory !== 'all' && (
          <div className="mb-8">
            <h2 className="text-xl font-medium text-gray-900 mb-2">
              {categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              {categories.find(c => c.id === selectedCategory)?.description || 
               `${categories.find(c => c.id === selectedCategory)?.services.length} services available`}
            </p>
          </div>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const category = categories.find(c => c.id === service.categoryId);
            
            return (
              <div
                key={service.id}
                className="border border-gray-200 rounded-lg hover:border-gray-300 transition-colors group"
              >
                <div className="p-6">
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-500">{category?.icon}</span>
                    <span className="text-sm text-gray-500">{category?.name}</span>
                  </div>

                  {/* Service Name */}
                  <h3 className="text-lg font-medium text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  {service.description && (
                    <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                      {service.description}
                    </p>
                  )}

                  {/* Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm">Price:</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900">${service.basePrice}</span>
                        <span className="text-sm text-gray-500 ml-1">
                          {service.unitType === 'fixed' ? '' : `per ${service.unitType?.replace('_', ' ')}`}
                        </span>
                      </div>
                    </div>

                    {service.estimatedTime && (
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">Time:</span>
                        </div>
                        <span className="text-sm text-gray-700">{service.estimatedTime}</span>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => {
                      window.location.href = `/quotes/new?service=${service.id}`;
                    }}
                    className="w-full py-2.5 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Get Quote</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-sm mx-auto">
              <div className="p-3 bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No services found
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                Try selecting a different category or adjusting your search.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="text-sm text-gray-700 underline hover:text-gray-900"
              >
                View all services
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-light text-gray-900 mb-4">
              Need a custom solution?
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Contact us for personalized service packages tailored to your specific requirements.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => window.location.href = '/quotes/new'}
                className="px-6 py-2.5 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
              >
                Get Started
              </button>
              <button
                onClick={() => window.location.href = '/contact'}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}