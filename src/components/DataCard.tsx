import { FileText, Calendar, AlertTriangle, Link2 } from 'lucide-react';

interface DataCardProps {
  subTeam: string;
  status: string;
  details: string;
  followUp: string;
  riskStatus: string;
  dependentOn: string;
}

export function DataCard({
  subTeam,
  status,
  details,
  followUp,
  riskStatus,
  dependentOn,
}: DataCardProps) {
  const getStatusColor = (status: string) => {
    if (status.toLowerCase() === 'completed') {
      return 'bg-green-50 text-green-700 border-green-200';
    }
    return 'bg-blue-50 text-blue-700 border-blue-200';
  };

  const getStatusDot = (status: string) => {
    if (status.toLowerCase() === 'completed') {
      return 'bg-green-500';
    }
    return 'bg-blue-500';
  };

  const InfoRow = ({
    icon: Icon,
    label,
    value
  }: {
    icon: React.ElementType;
    label: string;
    value: string;
  }) => {
    if (!value) return null;

    return (
      <div className="flex gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
        <div className="flex-shrink-0 mt-0.5">
          <Icon className="w-4 h-4 text-gray-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">{label}</p>
          <p className="text-sm text-gray-800 leading-relaxed">{value}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-300 animate-slideUp">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${getStatusDot(status)} animate-pulse`}></div>
            <h3 className="text-base font-bold text-gray-900">{subTeam}</h3>
          </div>
          <span
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold border ${getStatusColor(
              status
            )}`}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <InfoRow icon={FileText} label="Details" value={details} />
        <InfoRow icon={Calendar} label="Follow-up" value={followUp} />
        <InfoRow icon={AlertTriangle} label="Risk Status" value={riskStatus} />
        <InfoRow icon={Link2} label="Dependent On" value={dependentOn} />
      </div>
    </div>
  );
}
