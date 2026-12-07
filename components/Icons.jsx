const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function Star() {
  return (
    <svg {...base} width={22} height={22}>
      <path d="M12 3.7l2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.9l5.8-.9z" />
    </svg>
  );
}

export function Check() {
  return (
    <svg {...base}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg {...base}>
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export function Chevron({ open = false }) {
  return (
    <svg
      {...base}
      style={{
        transform: open ? 'rotate(180deg)' : 'none',
        transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg {...base}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
