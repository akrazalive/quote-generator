'use client';

import { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  ChevronUp, 
  ChevronDown,
  Save,
  X,
  Package,
  Tag
} from 'lucide-react';

interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  sortOrder: number;
  services: Service[];
}

interface Service {
  id: string;
  name: string;
  description?: string;
  basePrice: number;
  unitType?: string;
  minPrice?: number;
  maxPrice?: number;
  estimatedTime?: string;
  defaultScope?: string;
  categoryId: string;
  isActive: boolean;
  sortOrder: number;
}

export default function ServicesAdminPage() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  
  // Modals
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  
  // Form data
  const [editingCategory, setEditingCategory] = useState<Partial<ServiceCategory> | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  
  // Form inputs
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    icon: '🏠',
    color: '#3B82F6'
  });
  
  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    basePrice: '',
    unitType: 'fixed',
    minPrice: '',
    maxPrice: '',
    estimatedTime: '',
    defaultScope: '',
    categoryId: ''
  });

  // Fetch data
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/service-categories');
      const data = await response.json();
      setCategories(data);
      if (data.length > 0 && !selectedCategory) {
        setSelectedCategory(data[0].id);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCategory = async () => {
    try {
      const method = editingCategory?.id ? 'PUT' : 'POST';
      const url = editingCategory?.id 
        ? `/api/admin/service-categories/${editingCategory.id}`
        : '/api/admin/service-categories';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm)
      });
      
      if (response.ok) {
        setShowCategoryModal(false);
        setEditingCategory(null);
        setCategoryForm({ name: '', description: '', icon: '🏠', color: '#3B82F6' });
        fetchCategories();
      }
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleSaveService = async () => {
    try {
      const method = editingService?.id ? 'PUT' : 'POST';
      const url = editingService?.id 
        ? `/api/admin/services/${editingService.id}`
        : '/api/admin/services';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...serviceForm,
          categoryId: selectedCategory
        })
      });
      
      if (response.ok) {
        setShowServiceModal(false);
        setEditingService(null);
        setServiceForm({
          name: '', description: '', basePrice: '', unitType: 'fixed',
          minPrice: '', maxPrice: '', estimatedTime: '', defaultScope: '',
          categoryId: ''
        });
        fetchCategories();
      }
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const handleToggleActive = async (type: 'category' | 'service', id: string, currentStatus: boolean) => {
    try {
      const url = type === 'category' 
        ? `/api/admin/service-categories/${id}`
        : `/api/admin/services/${id}`;
      
      await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus })
      });
      
      fetchCategories();
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleDelete = async (type: 'category' | 'service', id: string) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;
    
    try {
      const url = type === 'category' 
        ? `/api/admin/service-categories/${id}`
        : `/api/admin/services/${id}`;
      
      await fetch(url, { method: 'DELETE' });
      fetchCategories();
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Cannot delete: This item is being used in quotes.');
    }
  };

  const handleReorder = async (type: 'up' | 'down', serviceId: string) => {
    const category = categories.find(c => c.id === selectedCategory);
    if (!category) return;
    
    const services = [...category.services];
    const currentIndex = services.findIndex(s => s.id === serviceId);
    
    if (type === 'up' && currentIndex > 0) {
      [services[currentIndex], services[currentIndex - 1]] = 
      [services[currentIndex - 1], services[currentIndex]];
    } else if (type === 'down' && currentIndex < services.length - 1) {
      [services[currentIndex], services[currentIndex + 1]] = 
      [services[currentIndex + 1], services[currentIndex]];
    } else {
      return;
    }
    
    // Update sort orders
    const updatedServices = services.map((service, index) => ({
      ...service,
      sortOrder: index
    }));
    
    try {
      await fetch('/api/admin/services/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: updatedServices.map(s => ({ id: s.id, sortOrder: s.sortOrder }))
        })
      });
      
      fetchCategories();
    } catch (error) {
      console.error('Error reordering:', error);
    }
  };

  const handleEditCategory = (category: ServiceCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description || '',
      icon: category.icon || '🏠',
      color: category.color || '#3B82F6'
    });
    setShowCategoryModal(true);
  };

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setServiceForm({
      name: service.name,
      description: service.description || '',
      basePrice: service.basePrice.toString(),
      unitType: service.unitType || 'fixed',
      minPrice: service.minPrice?.toString() || '',
      maxPrice: service.maxPrice?.toString() || '',
      estimatedTime: service.estimatedTime || '',
      defaultScope: service.defaultScope || '',
      categoryId: service.categoryId
    });
    setShowServiceModal(true);
  };

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Services Management</h1>
          <p className="text-gray-600 mt-2">
            Manage your service categories and individual services
          </p>
        </div>

        {/* Categories Sidebar & Main Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Categories Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Categories</h2>
                <button
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryForm({ name: '', description: '', icon: '🏠', color: '#3B82F6' });
                    setShowCategoryModal(true);
                  }}
                  className="flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  New
                </button>
              </div>
              
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-50 border border-blue-200'
                        : 'hover:bg-gray-50'
                    } ${!category.isActive ? 'opacity-60' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{category.icon}</span>
                        <div>
                          <div className="font-medium text-gray-800">{category.name}</div>
                          <div className="text-xs text-gray-500">
                            {category.services.length} services
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditCategory(category);
                          }}
                          className="p-1 text-gray-400 hover:text-blue-600 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleActive('category', category.id, category.isActive);
                          }}
                          className="p-1 text-gray-400 hover:text-green-600 rounded"
                        >
                          {category.isActive ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete('category', category.id);
                          }}
                          className="p-1 text-gray-400 hover:text-red-600 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Services Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              {/* Services Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {selectedCategoryData ? (
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{selectedCategoryData.icon}</span>
                          <div>
                            <div>{selectedCategoryData.name}</div>
                            <div className="text-sm text-gray-600">
                              {selectedCategoryData.description}
                            </div>
                          </div>
                        </div>
                      ) : (
                        'Select a category'
                      )}
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      if (!selectedCategory) {
                        alert('Please select a category first');
                        return;
                      }
                      setEditingService(null);
                      setServiceForm({
                        name: '', description: '', basePrice: '', unitType: 'fixed',
                        minPrice: '', maxPrice: '', estimatedTime: '', defaultScope: '',
                        categoryId: selectedCategory
                      });
                      setShowServiceModal(true);
                    }}
                    disabled={!selectedCategory}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                  </button>
                </div>
              </div>

              {/* Services List */}
              <div className="p-6">
                {!selectedCategory ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-700 mb-2">
                      Select a category
                    </h3>
                    <p className="text-gray-500">
                      Choose a category from the sidebar to view and manage its services
                    </p>
                  </div>
                ) : selectedCategoryData?.services.length === 0 ? (
                  <div className="text-center py-12">
                    <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-700 mb-2">
                      No services yet
                    </h3>
                    <p className="text-gray-500 mb-6">
                      Add your first service to this category
                    </p>
                    <button
                      onClick={() => {
                        setEditingService(null);
                        setServiceForm({
                          name: '', description: '', basePrice: '', unitType: 'fixed',
                          minPrice: '', maxPrice: '', estimatedTime: '', defaultScope: '',
                          categoryId: selectedCategory
                        });
                        setShowServiceModal(true);
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Plus className="w-4 h-4 inline mr-2" />
                      Add First Service
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedCategoryData?.services.map((service) => (
                      <div
                        key={service.id}
                        className={`p-4 border rounded-lg ${
                          service.isActive
                            ? 'border-gray-200 bg-white'
                            : 'border-gray-100 bg-gray-50 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="font-semibold text-gray-800">{service.name}</h3>
                                {service.description && (
                                  <p className="text-sm text-gray-600 mt-1">
                                    {service.description}
                                  </p>
                                )}
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-lg text-blue-600">
                                  ${service.basePrice}
                                </div>
                                {service.unitType && service.unitType !== 'fixed' && (
                                  <div className="text-xs text-gray-500 capitalize">
                                    per {service.unitType.replace('_', ' ')}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                              {service.estimatedTime && (
                                <div>
                                  <span className="text-gray-500">Time:</span>{' '}
                                  <span className="font-medium">{service.estimatedTime}</span>
                                </div>
                              )}
                              {service.minPrice && (
                                <div>
                                  <span className="text-gray-500">Min:</span>{' '}
                                  <span className="font-medium">${service.minPrice}</span>
                                </div>
                              )}
                              {service.maxPrice && (
                                <div>
                                  <span className="text-gray-500">Max:</span>{' '}
                                  <span className="font-medium">${service.maxPrice}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="ml-4 flex flex-col items-center space-y-2">
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleReorder('up', service.id)}
                                className="p-1 text-gray-400 hover:text-blue-600 rounded"
                                disabled={service.sortOrder === 0}
                              >
                                <ChevronUp className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleReorder('down', service.id)}
                                className="p-1 text-gray-400 hover:text-blue-600 rounded"
                                disabled={
                                  service.sortOrder === 
                                  (selectedCategoryData?.services.length || 1) - 1
                                }
                              >
                                <ChevronDown className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleEditService(service)}
                                className="p-1 text-gray-400 hover:text-blue-600 rounded"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleToggleActive('service', service.id, service.isActive)}
                                className="p-1 text-gray-400 hover:text-green-600 rounded"
                              >
                                {service.isActive ? (
                                  <Eye className="w-4 h-4" />
                                ) : (
                                  <EyeOff className="w-4 h-4" />
                                )}
                              </button>
                              <button
                                onClick={() => handleDelete('service', service.id)}
                                className="p-1 text-gray-400 hover:text-red-600 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Modal */}
{showCategoryModal && (
  <div className="fixed inset-0 z-50">
    {/* Backdrop with blur and dim */}
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={() => setShowCategoryModal(false)}
    />
    
    {/* Modal Container */}
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-gray-200">
        {/* Modal Header with gradient border bottom */}
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {editingCategory ? 'Edit Category' : 'New Category'}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {editingCategory ? 'Update category details' : 'Add a new service category'}
              </p>
            </div>
            <button
              onClick={() => setShowCategoryModal(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 hover:border-gray-300"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 120px)' }}>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                placeholder="e.g., Renovation"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Description
              </label>
              <textarea
                value={categoryForm.description}
                onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                rows={3}
                placeholder="Describe this category..."
              />
            </div>
            
            {/* Icon Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Icon
              </label>
              <div className="grid grid-cols-8 gap-2 mb-3">
                {['🏠', '🔧', '🛠️', '📦', '✨', '🔍', '🚿', '🔥', '❄️', '🔌', '💡', '🚪', '🪟', '🧱', '🎨', '🧹'].map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setCategoryForm({...categoryForm, icon})}
                    className={`text-2xl p-1 gap-1 rounded-lg border-2 transition-all ${
                      categoryForm.icon === icon
                        ? 'border-blue-500 bg-blue-50 scale-105'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({...categoryForm, icon: e.target.value})}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Or type any emoji..."
                />
                <div className="text-3xl bg-gray-100 p-3 rounded-xl border">
                  {categoryForm.icon || '🏠'}
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Color Theme
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="color"
                  value={categoryForm.color}
                  onChange={(e) => setCategoryForm({...categoryForm, color: e.target.value})}
                  className="w-16 h-16 cursor-pointer rounded-xl border-2 border-gray-200 hover:border-gray-300"
                />
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-2">Selected color:</div>
                  <div 
                    className="px-4 py-3 rounded-xl text-white font-medium"
                    style={{ backgroundColor: categoryForm.color }}
                  >
                    {categoryForm.color}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer with gradient border top */}
 {/* Fixed Footer - ALWAYS VISIBLE */}
        <div className="sticky bottom-0 left-0 right-0 px-6 py-5 border-t border-gray-200 bg-white">
          <div className="flex justify-end space-x-4">
            <button
              onClick={() => setShowCategoryModal(false)}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all min-w-[120px]"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveCategory}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg min-w-[120px]"
            >
              {editingCategory ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

{/* Service Modal */}
{showServiceModal && (
  <div className="fixed inset-0 z-50">
    {/* Backdrop with blur and dim */}
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={() => setShowServiceModal(false)}
    />
    
    {/* Modal Container */}
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden border border-gray-200">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {editingService ? 'Edit Service' : 'New Service'}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {selectedCategoryData?.name ? `Adding to: ${selectedCategoryData.name}` : 'Add a new service'}
              </p>
            </div>
            <button
              onClick={() => setShowServiceModal(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 hover:border-gray-300"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 120px)' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Service Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={serviceForm.name}
                  onChange={(e) => setServiceForm({...serviceForm, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  placeholder="e.g., Bathroom Renovation"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Description
                </label>
                <textarea
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  rows={3}
                  placeholder="Brief description of this service..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Default Scope of Work
                </label>
                <textarea
                  value={serviceForm.defaultScope}
                  onChange={(e) => setServiceForm({...serviceForm, defaultScope: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  rows={4}
                  placeholder="Default description that will appear in quotes..."
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Base Price ($) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={serviceForm.basePrice}
                      onChange={(e) => setServiceForm({...serviceForm, basePrice: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                      placeholder="1500.00"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Unit Type
                  </label>
                  <select
                    value={serviceForm.unitType}
                    onChange={(e) => setServiceForm({...serviceForm, unitType: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  >
                    <option value="fixed">Fixed Price</option>
                    <option value="hourly">Hourly Rate</option>
                    <option value="per_sqft">Per Square Foot</option>
                    <option value="per_unit">Per Unit</option>
                    <option value="per_room">Per Room</option>
                    <option value="per_project">Per Project</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Minimum Price ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={serviceForm.minPrice}
                      onChange={(e) => setServiceForm({...serviceForm, minPrice: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                      placeholder="Optional"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Maximum Price ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={serviceForm.maxPrice}
                      onChange={(e) => setServiceForm({...serviceForm, maxPrice: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Estimated Timeline
                </label>
                <input
                  type="text"
                  value={serviceForm.estimatedTime}
                  onChange={(e) => setServiceForm({...serviceForm, estimatedTime: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  placeholder="e.g., 2-3 weeks, 1 day, 4-6 hours"
                />
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">💡 Pricing Tip</h4>
                <p className="text-sm text-blue-700">
                  Set realistic min/max prices to guide your team and customers.
                  The base price will be used as the default.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowServiceModal(false)}
              className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveService}
              className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white font-medium rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg"
            >
              {editingService ? 'Update Service' : 'Create Service'}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}