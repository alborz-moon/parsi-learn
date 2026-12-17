/** Eight-point star divider: the brand's Persian geometric motif. */
export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <svg width="22" height="22" viewBox="0 0 64 64">
        <g fill="none" stroke="currentColor" strokeWidth="4">
          <rect x="16" y="16" width="32" height="32" />
          <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
        </g>
      </svg>
      <span />
    </div>
  );
}
