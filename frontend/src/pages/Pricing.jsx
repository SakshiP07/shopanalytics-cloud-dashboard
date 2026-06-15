import { Server, Database, HardDrive, Bell, IndianRupee } from 'lucide-react';
import { pricing } from '../data/dummyData';
import { formatINR } from '../utils/formatters';

const icons = {
  EC2: Server,
  RDS: Database,
  S3: HardDrive,
  CloudWatch: Bell,
};

export default function Pricing() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500">Estimated AWS infrastructure costs in Indian Rupees (₹)</p>

      {/* Total Cost Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-orange-200 bg-orange-50 p-5">
          <p className="text-sm font-medium text-gray-600">Total Monthly Cost</p>
          <p className="mt-1 text-3xl font-bold text-gray-800">{formatINR(pricing.totalMonthly)}</p>
        </div>
        <div className="rounded-xl border-2 border-blue-200 bg-blue-50 p-5">
          <p className="text-sm font-medium text-gray-600">Total Annual Cost</p>
          <p className="mt-1 text-3xl font-bold text-gray-800">{formatINR(pricing.totalAnnual)}</p>
        </div>
      </div>

      {/* Per-service costs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {pricing.services.map((svc) => {
          const Icon = icons[svc.name];
          return (
            <div key={svc.name} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="rounded-lg bg-gray-50 p-2 text-gray-600">
                  <Icon size={18} />
                </div>
                <h3 className="font-semibold text-gray-800">{svc.name}</h3>
              </div>

              <p className="text-xs text-gray-500 mb-3">{svc.detail}</p>

              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-gray-500">Monthly</p>
                  <p className="font-bold text-gray-800">{formatINR(svc.monthly)}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500">Annual</p>
                  <p className="font-bold text-gray-800">{formatINR(svc.annual)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total footer */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IndianRupee size={18} className="text-orange-500" />
            <span className="font-semibold text-gray-800">Grand Total</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">
              {formatINR(pricing.totalMonthly)}/mo · {formatINR(pricing.totalAnnual)}/yr
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
