interface OctagonalStarProps {
  className?: string;
}

/**
 * Ornamen garis bintang segi delapan (rub al-hizb) tipis.
 * Digunakan khusus di belakang potret hero dan di footer.
 */
export function OctagonalStar({ className = '' }: OctagonalStarProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Lapisan luar dua bujur sangkar berputar 45 derajat */}
      <rect
        x="76"
        y="76"
        width="248"
        height="248"
        stroke="currentColor"
        strokeWidth="1"
      />
      <rect
        x="76"
        y="76"
        width="248"
        height="248"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(45 200 200)"
      />
      {/* Garis dalam tipis untuk nuansa cetak buku pesantren modern */}
      <rect
        x="104"
        y="104"
        width="192"
        height="192"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.7"
      />
      <rect
        x="104"
        y="104"
        width="192"
        height="192"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.7"
        transform="rotate(45 200 200)"
      />
      <circle
        cx="200"
        cy="200"
        r="128"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.45"
      />
      <circle
        cx="200"
        cy="200"
        r="52"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.5"
      />
    </svg>
  );
}
