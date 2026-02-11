import { Body } from './typography';
import { Button } from './Button';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message = 'Something went wrong', onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <Body className="text-red-500 mb-4">{message}</Body>
      {onRetry && (
        <Button variant="text" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
