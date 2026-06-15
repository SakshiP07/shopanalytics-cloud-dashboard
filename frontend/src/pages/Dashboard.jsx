import { Store, ShoppingCart, Users, IndianRupee } from 'lucide-react';
import { businessKPIs, awsStatus } from '../data/dummyData';
import { formatINR, formatNumber } from '../utils/formatters';
import RevenueChart from '../components/charts/RevenueChart';

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function AwsCard({ label, name, status, detail, healthy }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${healthy ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {status}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-orange-600">{name}</p>
      <p className="mt-1 text-xs text-gray-500">{detail}</p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">Business Overview</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Stores" value={formatNumber(businessKPIs.totalStores)} icon={Store} color="bg-blue-50 text-blue-600" />
          <StatCard title="Total Orders" value={formatNumber(businessKPIs.totalOrders)} icon={ShoppingCart} color="bg-orange-50 text-orange-600" />
          <StatCard title="Total Customers" value={formatNumber(businessKPIs.totalCustomers)} icon={Users} color="bg-green-50 text-green-600" />
          <StatCard title="Revenue" value={formatINR(businessKPIs.revenue)} icon={IndianRupee} color="bg-purple-50 text-purple-600" />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">AWS Resources</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Object.values(awsStatus).map((item) => (
            <AwsCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold text-gray-800">Monthly Revenue Trend</h2>
        <RevenueChart />
      </section>
    </div>
  );
}
