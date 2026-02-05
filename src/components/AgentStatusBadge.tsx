interface AgentStatusBadgeProps {
  assignee?: string;
  status?: string;
  size?: 'sm' | 'md';
}

export default function AgentStatusBadge({
  assignee,
  status,
  size = 'sm',
}: AgentStatusBadgeProps) {
  const getStatusColor = (status?: string): string => {
    switch (status) {
      case 'progress':
        return '#22C55E';
      case 'assigned':
      case 'review':
        return '#EAB308';
      default:
        return '#6B7280';
    }
  };

  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-3 h-3';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  if (!assignee) {
    return (
      <div className={`flex items-center gap-1.5 ${textSize}`}>
        <span className={`${dotSize} rounded-full bg-gray-500`} />
        <span className="text-gray-400">Unassigned</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1.5 ${textSize}`}>
      <span
        className={`${dotSize} rounded-full`}
        style={{ backgroundColor: getStatusColor(status) }}
      />
      <span className="text-gray-300">{assignee}</span>
    </div>
  );
}
