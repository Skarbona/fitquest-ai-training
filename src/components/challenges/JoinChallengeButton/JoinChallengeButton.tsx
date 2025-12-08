import { Button } from '@/components/common';

interface JoinChallengeButtonProps {
  challengeId: string;
  isJoined: boolean;
  onJoin: (id: string) => void;
  onLeave: (id: string) => void;
  isLoading?: boolean;
}

export function JoinChallengeButton({
  challengeId,
  isJoined,
  onJoin,
  onLeave,
  isLoading = false,
}: JoinChallengeButtonProps) {
  const handleClick = () => {
    if (isJoined) {
      onLeave(challengeId);
    } else {
      onJoin(challengeId);
    }
  };

  return (
    <Button
      variant={isJoined ? 'outline' : 'primary'}
      onClick={handleClick}
      isLoading={isLoading}
    >
      {isJoined ? 'Leave Challenge' : 'Join Challenge'}
    </Button>
  );
}

