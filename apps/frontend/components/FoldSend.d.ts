export interface FoldSendProps {
  onSend?: () => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (reason: unknown) => void;
  onBeforeSend?: () => boolean;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
}

export default function FoldSend(props: FoldSendProps): JSX.Element;
