import { useMemo } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  className?: string;
  title?: string;
}

/**
 * Renders a razor-sharp, scannable QR code as pure SVG rectangles.
 * Ideal for both mobile displays and high-DPI A4/A5 printing.
 */
export function QrCodeSvg({
  value,
  size = 200,
  className = '',
  title = 'QR code for UP FSDA public disclosure portal',
}: QrCodeSvgProps) {
  const pathData = useMemo(() => {
    const safeValue = value.trim() || 'https://example.com';
    const qr = QRCode.create(safeValue, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const data = qr.modules.data;
    const margin = 2;
    const viewBoxSize = count + margin * 2;

    const parts: string[] = [];
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (data[row * count + col]) {
          const x = col + margin;
          const y = row + margin;
          parts.push(`M${x},${y}h1v1h-1z`);
        }
      }
    }

    return {
      viewBox: `0 0 ${viewBoxSize} ${viewBoxSize}`,
      d: parts.join(''),
    };
  }, [value]);

  return (
    <svg
      role="img"
      aria-label={title}
      width={size}
      height={size}
      viewBox={pathData.viewBox}
      shapeRendering="crispEdges"
      className={className}
    >
      <title>{title}</title>
      <rect width="100%" height="100%" fill="#FFFFFF" />
      <path d={pathData.d} fill="#0F172A" />
    </svg>
  );
}
