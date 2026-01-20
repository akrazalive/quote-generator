// components/QuoteForm.tsx
'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import AddressAutocomplete from './AddressAutocomplete';
import { useRouter } from 'next/navigation';
import { suggestAddOns, generateQuoteContent } from '@/utils/ai-service';

interface FormData {
  // Step 1: Address
  address: string;
  unit: string;
  city: string;
  postalCode: string;
  lat: string;
  lng: string;
  placeId: string;
  
  // Step 2: Job Details
  price: string;
  scope: string;
  timeline: string;
  measurements: string;
  
  // Step 3: Customer Info
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  
  serviceId: string;        // Store selected service ID
  serviceName: string;      // Store selected service name
  categoryId: string; 
  
  // Step 4: AI Options & Extras
  addOns: Array<{ id: string; name: string; price: number }>;
  specialRequirements: string;
  urgency: string;
}

// Memoized Step 1 Component
const Step1Address = memo(({ 
  formData, 
  handleAddressChange, 
  setFormData 
}: { 
  formData: FormData;
  handleAddressChange: (address: string, details?: any) => void;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}) => {
  const handleInputChange = useCallback((field: keyof FormData) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }));
    }, [setFormData]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">📍 Property Address</h2>
      <p className="text-gray-600 mb-6">Enter the property address where the work will be performed.</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Full Address *
          </label>
          <AddressAutocomplete 
            value={formData.address}
            onChange={handleAddressChange}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Start typing to search Canadian addresses
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Unit/Suite
            </label>
            <input
              type="text"
              value={formData.unit}
              onChange={handleInputChange('unit')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Unit 101"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              City *
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={handleInputChange('city')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Toronto"
              required
            />
          </div>
          
          <div className="col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Postal Code *
            </label>
            <input
              type="text"
              value={formData.postalCode}
              onChange={handleInputChange('postalCode')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="M5H 2N2"
              required
            />
          </div>
        </div>

        {formData.placeId && (
          <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700 border border-blue-200">
            <p className="font-medium">✓ Location Verified</p>
            <p className="text-xs mt-1">Place ID: {formData.placeId}</p>
            {formData.lat && formData.lng && (
              <p className="text-xs">Coordinates: {formData.lat}, {formData.lng}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

Step1Address.displayName = 'Step1Address';

// Memoized Step 2 Component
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
  minPrice?: number;
  maxPrice?: number;
  estimatedTime?: string;
  defaultScope?: string;
}

// Memoized Step 2 Component
const Step2JobDetails = memo(({ 
  formData, 
  setFormData 
}: { 
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}) => {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch categories and services on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // When a service is selected, populate the form
  useEffect(() => {
    if (selectedServiceId && categories.length > 0) {
      const selectedService = categories
        .flatMap(cat => cat.services)
        .find(service => service.id === selectedServiceId);
      
      if (selectedService) {
        const category = categories.find(cat => 
          cat.services.some(s => s.id === selectedServiceId)
        );
        
        setFormData(prev => ({
          ...prev,
          serviceId: selectedService.id,
          serviceName: selectedService.name,
          categoryId: category?.id || '',
          price: selectedService.basePrice.toString(),
          scope: selectedService.defaultScope || `${selectedService.name}. Includes materials and labor.`,
          timeline: selectedService.estimatedTime || '2-3 weeks',
        }));
      }
    }
  }, [selectedServiceId, categories, setFormData]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/service-categories');
      const data = await response.json();
      setCategories(data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setIsLoading(false);
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedServiceId('');
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
  };

  const handleInputChange = useCallback((field: keyof FormData) => 
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }));
    }, [setFormData]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">🛠️ Job Details</h2>
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);
  const servicesToShow = selectedCategoryId === 'all' 
    ? categories.flatMap(cat => cat.services)
    : selectedCategory?.services || [];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">🛠️ Job Details</h2>
      <p className="text-gray-600 mb-6">Describe the work to be performed and provide pricing details.</p>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-3 text-gray-700">
            Service Category *
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              className={`p-3 border rounded-lg flex flex-col items-center justify-center transition-all ${
                selectedCategoryId === 'all'
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl mb-1">📋</span>
              <span className="text-sm font-medium">All Services</span>
            </button>
            
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategorySelect(category.id)}
                className={`p-3 border rounded-lg flex flex-col items-center justify-center transition-all ${
                  selectedCategoryId === category.id
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                    : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl mb-1">{category.icon || '🏠'}</span>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedCategoryId && (
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-700">
              Select Service *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {servicesToShow.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleServiceSelect(service.id)}
                  className={`p-3 border rounded-lg text-left transition-all ${
                    selectedServiceId === service.id
                      ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-medium text-gray-800">{service.name}</div>
                  {service.description && (
                    <div className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {service.description}
                    </div>
                  )}
                  <div className="text-sm font-semibold text-blue-600 mt-2">
                    ${service.basePrice}
                  </div>
                  {service.estimatedTime && (
                    <div className="text-xs text-gray-500 mt-1">
                      ⏱️ {service.estimatedTime}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Estimated Price ($) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={formData.price}
                onChange={handleInputChange('price')}
                className="w-full p-2 pl-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                min="0"
                step="0.01"
                placeholder="1500.00"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Measurements / Dimensions
            </label>
            <textarea
              value={formData.measurements}
              onChange={handleInputChange('measurements')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={2}
              placeholder="e.g., Room size: 12x15 ft, Ceiling height: 9 ft"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Detailed Scope of Work
            </label>
            <textarea
              value={formData.scope}
              onChange={handleInputChange('scope')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={3}
              placeholder="Describe the work in detail, including materials, finishes, and specific tasks..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Timeline / Schedule
            </label>
            <input
              type="text"
              value={formData.timeline}
              onChange={handleInputChange('timeline')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 2-3 weeks, Start within 7 days, Immediate"
            />
          </div>
        </div>
      </div>
    </div>
  );
});

Step2JobDetails.displayName = 'Step2JobDetails';

// Memoized Step 3 Component
const Step3CustomerInfo = memo(({ 
  formData, 
  setFormData 
}: { 
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}) => {
  const handleInputChange = useCallback((field: keyof FormData) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }));
    }, [setFormData]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">👤 Customer Information</h2>
      <p className="text-gray-600 mb-6">Enter the customer's contact details for the quote.</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.customerName}
            onChange={handleInputChange('customerName')}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="John Smith"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Email Address *
            </label>
            <input
              type="email"
              value={formData.customerEmail}
              onChange={handleInputChange('customerEmail')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="john@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.customerPhone}
              onChange={handleInputChange('customerPhone')}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="(416) 555-1234"
              required
            />
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-2">Quote Delivery</h3>
          <p className="text-sm text-gray-600">
            The quote will be sent to the email above. A PDF version will be generated with property images and detailed scope.
          </p>
        </div>
      </div>
    </div>
  );
});

Step3CustomerInfo.displayName = 'Step3CustomerInfo';

// Memoized Step 4 Component
const Step4Review = memo(({ 
  formData, 
  setFormData,
  aiContent,
  setAiContent
}: { 
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  aiContent: {
    executiveSummary: string;
    scopeOfWork: string;
    assumptions: string;
    exclusions: string;
    schedule: string;
    warranty: string;
    nextSteps: string;
  };
  setAiContent: React.Dispatch<React.SetStateAction<{
    executiveSummary: string;
    scopeOfWork: string;
    assumptions: string;
    exclusions: string;
    schedule: string;
    warranty: string;
    nextSteps: string;
  }>>;
}) => {
  const [addOnOptions, setAddOnOptions] = useState<Array<{ id: string; name: string; price: number; description?: string }>>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showAiFields, setShowAiFields] = useState(false);

  // Fetch AI suggestions when step loads and service is selected
  useEffect(() => {
    if (formData.serviceName && formData.address && !isGenerating && addOnOptions.length === 0) {
      generateAiContent();
    }
  }, [formData.serviceName, formData.address]);

  const generateAiContent = async () => {
    if (!formData.serviceName || !formData.address) return;
    
    setIsGenerating(true);
    setProgress(0);
    
    try {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Generate add-ons
      const suggestedAddOns = await suggestAddOns(
        formData.categoryId || 'General',
        formData.serviceName,
        `${formData.address}, ${formData.city}`
      );
      
      const transformedAddOns = suggestedAddOns.map((addon: any) => ({
        id: addon.id || addon.name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        name: addon.name,
        price: addon.price,
        description: addon.description
      }));
      
      setAddOnOptions(transformedAddOns);
      setProgress(50);

      // Generate quote content
      const generatedContent = await generateQuoteContent({
        serviceCategory: formData.categoryId || 'General',
        serviceName: formData.serviceName,
        address: formData.address,
        city: formData.city,
        price: formData.price,
        scope: formData.scope,
        timeline: formData.timeline,
        measurements: formData.measurements
      });

      setAiContent(generatedContent);
      setProgress(100);
      
      setFormData(prev => ({
        ...prev,
        scope: prev.scope || generatedContent.scopeOfWork,
        specialRequirements: prev.specialRequirements || 
          `${generatedContent.assumptions}\n\n${generatedContent.exclusions}`
      }));

      clearInterval(progressInterval);
      setIsGenerating(false);
      
    } catch (error) {
      console.error('Error generating AI content:', error);
      setIsGenerating(false);
      setProgress(0);
      setAddOnOptions([
        { id: 'site_prep', name: 'Site Preparation & Cleanup', price: 250 },
        { id: 'material_delivery', name: 'Material Delivery', price: 150 },
        { id: 'permits', name: 'Permit Acquisition', price: 350 },
        { id: 'design_consult', name: 'Design Consultation', price: 200 },
        { id: 'extended_warranty', name: 'Extended Warranty (2 years)', price: 300 },
        { id: 'rush_fee', name: 'Rush Service Fee', price: 500 }
      ]);
    }
  };

  const toggleAddOn = useCallback((addOn: { id: string, name: string, price: number }) => {
    setFormData(prev => {
      const alreadySelected = prev.addOns.some(item => item.id === addOn.id);
      
      if (alreadySelected) {
        return { 
          ...prev, 
          addOns: prev.addOns.filter(item => item.id !== addOn.id) 
        };
      } else {
        return { 
          ...prev, 
          addOns: [...prev.addOns, addOn] 
        };
      }
    });
  }, [setFormData]);

  const calculateAddOnsTotal = useCallback(() => {
    return formData.addOns.reduce((sum, addOn) => sum + addOn.price, 0);
  }, [formData.addOns]);

  const handleUrgencyClick = useCallback((urgency: string) => {
    setFormData(prev => ({ ...prev, urgency }));
  }, [setFormData]);

  const handleSpecialRequirementsChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, specialRequirements: e.target.value }));
  }, [setFormData]);

  const handleAiContentChange = useCallback((field: keyof typeof aiContent) => 
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setAiContent(prev => ({ ...prev, [field]: e.target.value }));
    }, [setAiContent]);

  const applyAiContent = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      scope: aiContent.scopeOfWork,
      specialRequirements: `${aiContent.assumptions}\n\n${aiContent.exclusions}\n\n${prev.specialRequirements || ''}`.trim()
    }));
    alert('AI content applied to quote!');
  }, [aiContent, setFormData]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">✨ AI Options & Review</h2>
      <p className="text-gray-600 mb-6">Configure AI enhancements and review your quote details.</p>
      
      {isGenerating && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-blue-700">🤖 AI is generating content...</span>
            <span className="text-sm font-semibold text-blue-600">{progress}%</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-blue-600 mt-2">
            Generating add-ons and professional content based on your service...
          </p>
        </div>
      )}

      <div className="space-y-8">
        <div className="border border-gray-200 rounded-lg p-5 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center">
              <span className="mr-2">🤖</span> AI Content Generation
            </h3>
            <button
              type="button"
              onClick={() => setShowAiFields(!showAiFields)}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              {showAiFields ? 'Hide AI Fields' : 'Show AI Fields'}
            </button>
          </div>
          
          <div className="space-y-3 mb-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                readOnly
                disabled
              />
              <div>
                <span className="text-gray-700 font-medium">AI Content Generation Enabled</span>
                <p className="text-sm text-gray-500">
                  Professional content generated based on service and location
                </p>
              </div>
            </label>
          </div>

          {showAiFields && (
            <div className="mt-4 space-y-4 border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Executive Summary
                  </label>
                  <textarea
                    value={aiContent.executiveSummary}
                    onChange={handleAiContentChange('executiveSummary')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated summary..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Scope of Work
                  </label>
                  <textarea
                    value={aiContent.scopeOfWork}
                    onChange={handleAiContentChange('scopeOfWork')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated scope..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Assumptions
                  </label>
                  <textarea
                    value={aiContent.assumptions}
                    onChange={handleAiContentChange('assumptions')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated assumptions..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Exclusions
                  </label>
                  <textarea
                    value={aiContent.exclusions}
                    onChange={handleAiContentChange('exclusions')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated exclusions..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Schedule
                  </label>
                  <textarea
                    value={aiContent.schedule}
                    onChange={handleAiContentChange('schedule')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated schedule..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Warranty
                  </label>
                  <textarea
                    value={aiContent.warranty}
                    onChange={handleAiContentChange('warranty')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated warranty..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Next Steps
                  </label>
                  <textarea
                    value={aiContent.nextSteps}
                    onChange={handleAiContentChange('nextSteps')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                    placeholder="AI-generated next steps..."
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={applyAiContent}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                >
                  Apply AI Content to Quote
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="border border-gray-200 rounded-lg p-5 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800">➕ AI-Suggested Add-ons</h3>
            {!isGenerating && (
              <button
                type="button"
                onClick={generateAiContent}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Regenerate Suggestions
              </button>
            )}
          </div>
          
          {isGenerating ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="h-4 w-4 bg-gray-300 rounded"></div>
                    <div className="space-y-2">
                      <div className="h-3 w-32 bg-gray-300 rounded"></div>
                      <div className="h-2 w-24 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="h-3 w-16 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {addOnOptions.map((addOn) => (
                  <label
                    key={addOn.id}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${
                      formData.addOns.some(item => item.id === addOn.id)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.addOns.some(item => item.id === addOn.id)}
                          onChange={() => toggleAddOn(addOn)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <div>
                          <span className="text-gray-700 font-medium">{addOn.name}</span>
                          {addOn.description && (
                            <p className="text-sm text-gray-500 mt-1">{addOn.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="font-semibold text-blue-600 whitespace-nowrap ml-4">
                      +${addOn.price}
                    </span>
                  </label>
                ))}
              </div>
              
              {addOnOptions.length === 0 && (
                <p className="text-gray-500 text-center py-4">
                  No add-ons suggested yet. Complete previous steps or click "Regenerate Suggestions".
                </p>
              )}

              {formData.addOns.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Add-ons Total:</span>
                    <span className="font-semibold">+${calculateAddOnsTotal()}</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Urgency Level
            </label>
            <div className="flex space-x-3">
              {[
                { id: 'low', label: 'Low', desc: 'Flexible timeline' },
                { id: 'normal', label: 'Normal', desc: 'Standard scheduling' },
                { id: 'high', label: 'High', desc: 'Priority scheduling' },
                { id: 'urgent', label: 'Urgent', desc: 'Immediate attention' }
              ].map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => handleUrgencyClick(level.id)}
                  className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                    formData.urgency === level.id
                      ? 'border-red-500 bg-red-50 text-red-700 ring-2 ring-red-200'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Special Requirements or Notes
            </label>
            <textarea
              value={formData.specialRequirements}
              onChange={handleSpecialRequirementsChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={3}
              placeholder="Any special instructions, site access requirements, or additional notes..."
            />
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg p-5 bg-blue-50">
          <h3 className="font-semibold text-gray-800 mb-4">📋 Quote Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Service:</span>
              <span className="font-medium capitalize">{formData.serviceName || 'Not specified'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Location:</span>
              <span className="font-medium">{formData.address}, {formData.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Customer:</span>
              <span className="font-medium">{formData.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Base Price:</span>
              <span className="font-medium">${formData.price || '0.00'}</span>
            </div>
            {formData.addOns.length > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Add-ons:</span>
                <span className="font-medium text-green-600">+${calculateAddOnsTotal()}</span>
              </div>
            )}
            <div className="pt-2 border-t border-gray-300">
              <div className="flex justify-between font-semibold text-lg">
                <span>Estimated Total:</span>
                <span className="text-blue-600">
                  ${(parseFloat(formData.price || '0') + calculateAddOnsTotal()).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

Step4Review.displayName = 'Step4Review';

// Main Form Component
export default function QuoteForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState<FormData>({
    address: '',
    unit: '',
    city: '',
    postalCode: '',
    lat: '',
    lng: '',
    placeId: '',
    price: '',
    scope: '',
    timeline: '',
    measurements: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    serviceId: '',
    serviceName: '',
    categoryId: '',
    addOns: [],
    specialRequirements: '',
    urgency: 'normal'
  });

  const [aiContent, setAiContent] = useState({
    executiveSummary: '',
    scopeOfWork: '',
    assumptions: '',
    exclusions: '',
    schedule: '',
    warranty: '',
    nextSteps: ''
  });

  // Initialize with Canadian sample data
  useEffect(() => {
    const sampleData: Partial<FormData> = {
      address: '100 Queen St W',
      unit: 'Suite 200',
      city: 'Toronto',
      postalCode: 'M5H 2N2',
      price: '1500.00',
      scope: 'Complete bathroom renovation including tiling, plumbing fixtures, and lighting installation.',
      timeline: '3-4 weeks',
      customerName: 'Alex Johnson',
      customerEmail: 'alex.johnson@example.com',
      customerPhone: '(416) 555-1234',
      serviceId: '',
      serviceName: 'Bathroom Renovation',
      categoryId: '',
      measurements: 'Bathroom: 8x10 ft',
      urgency: 'normal',
      addOns: []
    };
    
    setFormData(prev => ({ ...prev, ...sampleData }));
  }, []);

  const handleAddressChange = useCallback((address: string, details?: {
    street?: string;
    city?: string;
    postalCode?: string;
    province?: string;
    country?: string;
    lat?: number;
    lng?: number;
    placeId?: string;
  }) => {
    setFormData(prev => ({
      ...prev,
      address,
      city: details?.city || prev.city,
      postalCode: details?.postalCode || prev.postalCode,
      lat: details?.lat?.toString() || '',
      lng: details?.lng?.toString() || '',
      placeId: details?.placeId || ''
    }));
  }, []);

  const handleNext = useCallback(() => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep]);

  const handleBack = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const aiGeneratedContent = {
        executiveSummary: aiContent.executiveSummary,
        scopeOfWork: aiContent.scopeOfWork,
        assumptions: aiContent.assumptions,
        exclusions: aiContent.exclusions,
        schedule: aiContent.schedule,
        warranty: aiContent.warranty,
        nextSteps: aiContent.nextSteps
      };

      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          serviceId: formData.serviceId,
          categoryId: formData.categoryId,
          serviceName: formData.serviceName,
          lat: formData.lat ? parseFloat(formData.lat) : undefined,
          lng: formData.lng ? parseFloat(formData.lng) : undefined,
          aiGeneratedContent,
          addOns: formData.addOns,
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create quote');
      }

      const result = await response.json();
      router.push(`/quotes/${result.id}`);
    } catch (error: any) {
      console.error('Error creating quote:', error);
      alert(`Failed to create quote: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.currentTarget.tagName !== 'TEXTAREA') {
      e.preventDefault();
    }
  }, []);

  const renderStep = useCallback(() => {
    const stepProps = {
      formData,
      handleAddressChange,
      setFormData
    };

    switch (currentStep) {
      case 1:
        return <Step1Address key="step1" {...stepProps} />;
      case 2:
        return <Step2JobDetails key="step2" formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3CustomerInfo key="step3" formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4Review 
          key="step4" 
          formData={formData} 
          setFormData={setFormData} 
          aiContent={aiContent} 
          setAiContent={setAiContent} 
        />;
      default:
        return <Step1Address key="step1" {...stepProps} />;
    }
  }, [currentStep, formData, handleAddressChange, aiContent, setAiContent]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Create New Quote</h1>
          <span className="text-sm font-medium text-gray-600">
            Step {currentStep} of {totalSteps}
          </span>
        </div>
        
        <div className="flex items-center">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step < currentStep
                    ? 'bg-green-500 text-white'
                    : step === currentStep
                    ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step < currentStep ? '✓' : step}
              </div>
              {step < totalSteps && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    step < currentStep ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Address</span>
          <span>Job Details</span>
          <span>Customer</span>
          <span>Review</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200">
        {renderStep()}
      </form>

      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 -mt-6">
        <button
          type="button"
          onClick={handleBack}
          disabled={currentStep === 1 || loading}
          className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← Back
        </button>
        
        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Continue →
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {loading ? 'Creating Quote...' : 'Generate Quote & PDF'}
          </button>
        )}
      </div>
    </div>
  );
}