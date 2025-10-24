interface PieChartProps {
  completed: number;
  inProgress: number;
}

export function PieChart({ completed, inProgress }: PieChartProps) {
  const total = completed + inProgress;

  if (total === 0) return null;

  const completedPercentage = (completed / total) * 100;
  const inProgressPercentage = (inProgress / total) * 100;

  const completedAngle = (completedPercentage / 100) * 360;
  const radius = 70;
  const centerX = 90;
  const centerY = 90;

  const getCoordinatesForPercent = (percent: number) => {
    const angle = (percent / 100) * 360;
    const radians = ((angle - 90) * Math.PI) / 180;
    const x = centerX + radius * Math.cos(radians);
    const y = centerY + radius * Math.sin(radians);
    return { x, y };
  };

  const startPoint = getCoordinatesForPercent(0);
  const endPoint = getCoordinatesForPercent(completedPercentage);

  const largeArcFlag = completedPercentage > 50 ? 1 : 0;

  const completedPath =
    completedPercentage === 100
      ? `M ${centerX},${centerY} m 0,-${radius} a ${radius},${radius} 0 1,1 0,${radius * 2} a ${radius},${radius} 0 1,1 0,-${radius * 2}`
      : completedPercentage === 0
      ? ''
      : `M ${centerX},${centerY} L ${startPoint.x},${startPoint.y} A ${radius},${radius} 0 ${largeArcFlag},1 ${endPoint.x},${endPoint.y} Z`;

  const inProgressPath =
    inProgressPercentage === 100
      ? `M ${centerX},${centerY} m 0,-${radius} a ${radius},${radius} 0 1,1 0,${radius * 2} a ${radius},${radius} 0 1,1 0,-${radius * 2}`
      : inProgressPercentage === 0
      ? ''
      : `M ${centerX},${centerY} L ${endPoint.x},${endPoint.y} A ${radius},${radius} 0 ${inProgressPercentage > 50 ? 1 : 0},1 ${startPoint.x},${startPoint.y} Z`;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
          {completedPath && (
            <path d={completedPath} fill="#10b981" className="transition-all duration-500" />
          )}
          {inProgressPath && (
            <path d={inProgressPath} fill="#3b82f6" className="transition-all duration-500" />
          )}
          <circle cx={centerX} cy={centerY} r="50" fill="white" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <div className="text-2xl font-bold text-gray-900">{total}</div>
          <div className="text-xs text-gray-500">Total</div>
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-center justify-between gap-3 px-3 py-2 bg-green-50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm font-medium text-gray-700">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">{completed}</span>
            <span className="text-xs text-gray-500">({completedPercentage.toFixed(0)}%)</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-3 py-2 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-sm font-medium text-gray-700">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">{inProgress}</span>
            <span className="text-xs text-gray-500">({inProgressPercentage.toFixed(0)}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
