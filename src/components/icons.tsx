/**
 * Four inline SVGs instead of an icon dependency. All are decorative, since the
 * surrounding text carries the meaning, so each one is aria-hidden.
 */

type Props = { className?: string };

export function ArrowIcon({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M13 8H3M7 4L3 8l4 4" />
    </svg>
  );
}

export function ExternalIcon({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 3h7v7M13 3L6.5 9.5M11 10.5V13H3V5h2.5" />
    </svg>
  );
}

export function CheckIcon({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8.5l3.5 3.5L13 5" />
    </svg>
  );
}
