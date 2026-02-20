import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  isResolved: boolean;
  rewardClaimed?: boolean;
}

export default function StatusBadge({ isResolved, rewardClaimed }: StatusBadgeProps) {
  if (rewardClaimed !== undefined) {
    return (
      <Badge
        className={
          rewardClaimed
            ? 'bg-green text-white hover:bg-green/90'
            : 'bg-status-pending text-gray-800 hover:bg-status-pending/90'
        }
      >
        {rewardClaimed ? 'Reward Claimed' : 'Pending Reward'}
      </Badge>
    );
  }

  return (
    <Badge
      className={
        isResolved
          ? 'bg-status-completed text-white hover:bg-status-completed/90'
          : 'bg-status-pending text-gray-800 hover:bg-status-pending/90'
      }
    >
      {isResolved ? 'Resolved' : 'Pending'}
    </Badge>
  );
}
