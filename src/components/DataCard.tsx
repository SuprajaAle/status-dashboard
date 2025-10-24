import { CheckCircle2, Clock, FileText, Calendar, AlertTriangle, Link2, ChevronRight } from 'lucide-react';

interface DataCardProps {
  record: Record<string, string>;
}

export function DataCard({ record }: DataCardProps) {
  const statusField = record['Status_with_upstream'] || '';
  const subTeamField = record['Sub_Team'] || '';
  const feTeamField = record['FE_Team'] || '';

  const getStatusColor = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus === 'completed') {
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        icon: 'text-emerald-600',
        border: 'border-emerald-200'
      };
    }
    return {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
      icon: 'text-slate-600',
      border: 'border-slate-200'
    };
  };

  const statusColors = getStatusColor(statusField);

  const knownFieldsMap: Record<string, { icon: any; label: string; priority: number }> = {
    'Details': { icon: FileText, label: 'Details', priority: 1 },
    'Follow_up': { icon: Calendar, label: 'Follow-up', priority: 2 },
    'Risk_Status': { icon: AlertTriangle, label: 'Risk Status', priority: 3 },
    'Dependent_on': { icon: Link2, label: 'Dependencies', priority: 4 }
  };

  const excludeFields = new Set(['FE_Team', 'Sub_Team', 'Status_with_upstream']);

  const fields = Object.entries(record)
    .filter(([key, value]) => !excludeFields.has(key) && value && value.trim() !== '')
    .map(([key, value]) => ({
      key,
      value,
      icon: knownFieldsMap[key]?.icon || ChevronRight,
      label: knownFieldsMap[key]?.label || key.replace(/_/g, ' '),
      priority: knownFieldsMap[key]?.priority || 999
    }))
    .sort((a, b) => a.priority - b.priority);

  const InfoRow = ({
    icon: Icon,
    label,
    value
  }: {
    icon: React.ElementType;
    label: string;
    value: string;
  }) => (
    <div className="flex gap-3 py-3 border-b border-slate-100 last:border-0">
      <div className="flex-shrink-0 mt-0.5">
        <Icon className="w-[16px] h-[16px] text-slate-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-medium text-slate-500 mb-1 uppercase tracking-wide">{label}</p>
        <p className="text-[13px] text-slate-800 leading-relaxed">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-slate-300">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {statusField.toLowerCase() === 'completed' ? (
                <CheckCircle2 className="w-[16px] h-[16px] text-emerald-600 flex-shrink-0" />
              ) : (
                <Clock className="w-[16px] h-[16px] text-slate-600 flex-shrink-0" />
              )}
              <h3 className="text-[15px] font-medium text-slate-900 truncate">{subTeamField}</h3>
            </div>
            <p className="text-[12px] text-slate-600">{feTeamField}</p>
          </div>
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium border ${statusColors.bg} ${statusColors.text} ${statusColors.border} flex-shrink-0`}
          >
            {statusField}
          </span>
        </div>
      </div>

      <div className="px-5 py-2">
        {fields.length > 0 ? (
          fields.map(({ key, value, icon, label }) => (
            <InfoRow key={key} icon={icon} label={label} value={value} />
          ))
        ) : (
          <div className="py-6 text-center">
            <p className="text-[12px] text-slate-500">No additional details available</p>
          </div>
        )}
      </div>
    </div>
  );
}
