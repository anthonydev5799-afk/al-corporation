export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="AL Corporation logo"
    >
      <rect width="40" height="40" rx="8" fill="#0D0D0D" />
      <path
        d="M8 30L14 10H16L22 30H20L18.4 24.5H11.6L10 30H8ZM12.2 22.5H17.8L15 13.5L12.2 22.5Z"
        fill="#B8935A"
      />
      <path d="M24 10H26V28H33V30H24V10Z" fill="#FFFFFF" />
    </svg>
  );
}
