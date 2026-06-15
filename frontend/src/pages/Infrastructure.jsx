import { Server, Database, HardDrive, Gauge, Network, Shield } from 'lucide-react';
import { infrastructure } from '../data/dummyData';
import { getStatusStyle } from '../utils/formatters';

function InfoCard({ icon: Icon, title, fields, status }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
          <Icon size={18} />
        </div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>

      <div className="space-y-2">
        {fields.map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="font-medium text-gray-800 text-right max-w-[60%]">{value}</span>
          </div>
        ))}
      </div>

      {status && (
        <div className="mt-4">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusStyle(status)}`}>
            {status}
          </span>
        </div>
      )}
    </div>
  );
}

export default function Infrastructure() {
  const { ec2, rds, s3, cloudwatch, vpc, iam } = infrastructure;

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500">
        AWS services created for ShopAnalytics Cloud Dashboard (college exam setup)
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InfoCard
          icon={Server}
          title={ec2.title}
          status={ec2.status}
          fields={[
            { label: 'Instance Name', value: ec2.name },
            { label: 'AMI', value: ec2.ami },
            { label: 'Instance Type', value: ec2.type },
            { label: 'Key Pair', value: ec2.keyPair },
            { label: 'Network', value: ec2.network },
          ]}
        />

        <InfoCard
          icon={Database}
          title={rds.title}
          status={rds.status}
          fields={[
            { label: 'Database Name', value: rds.name },
            { label: 'Engine', value: rds.engine },
            { label: 'Master Username', value: rds.username },
            { label: 'Tier', value: rds.tier },
          ]}
        />

        <InfoCard
          icon={HardDrive}
          title={s3.title}
          status={s3.status}
          fields={[
            { label: 'Bucket Name', value: s3.name },
            { label: 'Purpose', value: s3.purpose },
          ]}
        />

        <InfoCard
          icon={Gauge}
          title={cloudwatch.title}
          status={cloudwatch.status}
          fields={[
            { label: 'Dashboard', value: cloudwatch.dashboard },
            { label: 'Widgets', value: cloudwatch.widgets },
          ]}
        />

        <InfoCard
          icon={Network}
          title={vpc.title}
          status={vpc.status}
          fields={[
            { label: 'VPC Name', value: vpc.name },
            { label: 'Public Subnet', value: vpc.publicSubnet },
            { label: 'Private Subnet', value: vpc.privateSubnet },
          ]}
        />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
            <Shield size={18} />
          </div>
          <h3 className="font-semibold text-gray-800">IAM — Identity & Access Management</h3>
        </div>

        <p className="mb-3 text-xs font-medium text-gray-500 uppercase">Groups</p>
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {iam.groups.map((item) => (
            <div key={item.name} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="mt-1 text-xs text-gray-500">{item.access}</p>
            </div>
          ))}
        </div>

        <p className="mb-3 text-xs font-medium text-gray-500 uppercase">Users</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {iam.users.map((item) => (
            <div key={item.username} className="rounded-lg border border-orange-100 bg-orange-50 p-4">
              <p className="font-semibold text-gray-800">{item.username}</p>
              <p className="mt-1 text-xs text-orange-600">Group: {item.group}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
