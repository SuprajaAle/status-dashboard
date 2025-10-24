interface PieChartProps {
  completed: number;
  inProgress: number;
}

export function PieChart({ completed, inProgress }: PieChartProps) {
  const total = completed + inProgress;

  if (total === 0) return null;

  const completedPercentage = (completed / total) * 100;
  const inProgressPercentage = (inProgress / total) * 100;

  const radius = 65;
  const centerX = 85;
  const centerY = 85;
  const strokeWidth = 14;

  const circumference = 2 * Math.PI * radius;
  const completedStrokeDasharray = (completedPercentage / 100) * circumference;
  const inProgressStrokeDasharray = (inProgressPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative">
        <svg width="170" height="170" viewBox="0 0 170 170" className="transform -rotate-90">
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
          />
          {completedPercentage > 0 && (
            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="#10b981"
              strokeWidth={strokeWidth}
              strokeDasharray={`${completedStrokeDasharray} ${circumference}`}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          )}
          {inProgressPercentage > 0 && (
            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="#64748b"
              strokeWidth={strokeWidth}
              strokeDasharray={`${inProgressStrokeDasharray} ${circumference}`}
              strokeDashoffset={-completedStrokeDasharray}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <div className="text-[32px] font-normal text-slate-900">{total}</div>
          <div className="text-[12px] text-slate-500 font-normal">Total</div>
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-center justify-between px-3 py-2.5 bg-white rounded-lg border border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
            <span className="text-[13px] font-normal text-slate-700">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-slate-900">{completed}</span>
            <span className="text-[11px] text-slate-500">({completedPercentage.toFixed(0)}%)</span>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2.5 bg-white rounded-lg border border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
            <span className="text-[13px] font-normal text-slate-700">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-slate-900">{inProgress}</span>
            <span className="text-[11px] text-slate-500">({inProgressPercentage.toFixed(0)}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
