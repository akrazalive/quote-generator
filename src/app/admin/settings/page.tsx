import { Building2, Mail, Globe, Upload, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Company Settings</h1>
        <p className="mt-1 text-gray-600">Configure your company information and preferences</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <form className="space-y-8">
          {/* Company Info */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Company Information</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="company-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    id="company-name"
                    className="block w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Company LLC"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    className="block w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="contact@company.com"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Logo Upload */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Company Logo</h2>
            <div className="flex items-center space-x-6">
              <div className="h-20 w-20 rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
                <Upload className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  Upload your company logo (PNG, JPG, SVG)
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Recommended size: 200x200px
                </p>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Terms & Conditions</h2>
            <div>
              <label htmlFor="terms" className="block text-sm font-medium text-gray-700 mb-2">
                Default Terms (appears on all quotes)
              </label>
              <textarea
                id="terms"
                rows={6}
                className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your standard terms and conditions here..."
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Coming Soon Sections */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Payment Settings</h3>
              <p className="text-sm text-gray-600">Configure payment methods and bank details</p>
            </div>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              Coming Soon
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Tax Configuration</h3>
              <p className="text-sm text-gray-600">Set up tax rates and rules</p>
            </div>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              Coming Soon
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Email Templates</h3>
              <p className="text-sm text-gray-600">Customize email notifications</p>
            </div>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}