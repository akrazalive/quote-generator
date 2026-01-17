import { Users, UserPlus, Mail, Shield } from 'lucide-react';

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
          <p className="mt-1 text-gray-600">Manage users and permissions</p>
        </div>
        <button className="flex items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Member
        </button>
      </div>

      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
        <Users className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">Team features coming soon</h3>
        <p className="mt-2 text-gray-600">
          Invite team members and manage permissions in the next update.
        </p>
      </div>
    </div>
  );
}