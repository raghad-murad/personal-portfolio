import {
  siDocker,
  siFastapi,
  siFirebase,
  siGooglegemini,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siTypescript,
  siVitest,
  type SimpleIcon,
} from 'simple-icons';

/** Real brand marks for the technologies shown on project cards. Anything missing falls back to text only. */
const icons: Record<string, SimpleIcon> = {
  Docker: siDocker,
  FastAPI: siFastapi,
  Firebase: siFirebase,
  'Gemini API': siGooglegemini,
  PostgreSQL: siPostgresql,
  Python: siPython,
  PyTorch: siPytorch,
  React: siReact,
  TypeScript: siTypescript,
  Vitest: siVitest,
};

/** Very dark brand colours disappear on the night background, so those use cream instead. */
function readable(hex: string): string {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.09 ? '#F4DFD1' : `#${hex}`;
}

export default function TechChip({ name }: { name: string }) {
  const icon = icons[name];
  return (
    <li className="chip">
      {icon && (
        <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill={readable(icon.hex)}>
          <path d={icon.path} />
        </svg>
      )}
      {name}
    </li>
  );
}
