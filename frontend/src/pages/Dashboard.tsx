import AdminLayout from '../components/Layout/AdminLayout';

export default function Dashboard() {
  return (
    <AdminLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Welcome to your document management system.</p>
      </div>
    </AdminLayout>
  );
}