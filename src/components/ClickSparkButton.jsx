import { useState } from 'react';

const SPARK_VECTORS = [
  { tx: '-16px', ty: '-18px' },
  { tx: '0px', ty: '-22px' },
  { tx: '16px', ty: '-18px' },
  { tx: '-20px', ty: '4px' },
  { tx: '20px', ty: '4px' },
];

export function ClickSparkButton({
  children,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const [sparks, setSparks] = useState([]);

  const handleClick = (e) => {
    const id = Date.now();
    setSparks((prev) => [...prev, id]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((item) => item !== id));
    }, 600);
    if (onClick) onClick(e);
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`relative overflow-visible ${className}`}
      {...props}
    >
      {children}
      {sparks.map((id) => (
        <span
          key={id}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {SPARK_VECTORS.map((vec, idx) => (
            <span
              key={idx}
              style={{ '--tx': vec.tx, '--ty': vec.ty }}
              className="spark-dot absolute h-1.5 w-1.5 rounded-full bg-champagne"
            />
          ))}
        </span>
      ))}
    </button>
  );
}
