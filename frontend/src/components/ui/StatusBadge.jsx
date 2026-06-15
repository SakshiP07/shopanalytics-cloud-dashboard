import { getStatusBadge } from '../../utils/formatters';

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${getStatusBadge(status)}`}>
      {status}
    </span>
  );
}
