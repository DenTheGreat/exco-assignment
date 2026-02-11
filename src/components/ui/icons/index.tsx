interface IconProps {
  size?: number;
  className?: string;
}

export function PlusIcon({ size = 13, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 13 13" fill="none" className={className} aria-hidden="true">
      <path d="M4.85664 13H8.14336V8.14338H13V4.85666H8.14336V1.69506e-05H4.85664V4.85666H1.15572e-06V8.14338H4.85664V13Z" fill="currentColor"/>
    </svg>
  );
}

export function EditIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g clipPath="url(#clip-edit)">
        <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor"/>
      </g>
      <defs>
        <clipPath id="clip-edit">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}

export function ChevronLeftIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g clipPath="url(#clip-back)">
        <path d="M7.828 11L20 11V13L7.828 13L13.192 18.364L11.778 19.778L4 12L11.778 4.222L13.192 5.636L7.828 11Z" fill="currentColor"/>
      </g>
      <defs>
        <clipPath id="clip-back">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}

export function TrashIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
    </svg>
  );
}

export function CancelCircleIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M12.59 6L10 8.59L7.41 6L6 7.41L8.59 10L6 12.59L7.41 14L10 11.41L12.59 14L14 12.59L11.41 10L14 7.41L12.59 6ZM10 0C4.47 0 0 4.47 0 10C0 15.53 4.47 20 10 20C15.53 20 20 15.53 20 10C20 4.47 15.53 0 10 0ZM10 18C5.59 18 2 14.41 2 10C2 5.59 5.59 2 10 2C14.41 2 18 5.59 18 10C18 14.41 14.41 18 10 18Z" fill="currentColor"/>
    </svg>
  );
}

export function SendIcon({ size = 21, className = '' }: IconProps) {
  return (
    <svg width={size} height={Math.round(size * 18 / 21)} viewBox="0 0 21 18" fill="none" className={className} aria-hidden="true">
      <path d="M0.00999999 18L21 9L0.00999999 0L0 7L15 9L0 11L0.00999999 18Z" fill="currentColor"/>
    </svg>
  );
}
