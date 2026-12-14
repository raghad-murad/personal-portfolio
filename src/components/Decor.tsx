import type { SVGProps } from 'react';

/** Small hand-drawn decorations and brand marks shared across sections. */

export function MoonCat(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path d="M26 5a15.5 15.5 0 1 0 9.5 22A12.5 12.5 0 0 1 26 5z" fill="currentColor" />
      <path d="M8 13l1-6 5 3.5M18 9.5 23 6l1 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.7 6.6 4.7 10.9 12 12-7.3 1.1-11.3 5.4-12 12-.7-6.6-4.700-10.900-12-12 7.300-1.100 11.300-5.400 12-12z" />
    </svg>
  );
}

export function Crescent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M42 6a27 27 0 1 0 16 40A22 22 0 0 1 42 6z" />
    </svg>
  );
}

export function Sprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 120" fill="none" aria-hidden="true" {...props}>
      <path d="M40 120C40 80 38 50 44 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <g fill="currentColor">
        <path d="M41 96c-14-2-22-10-24-22 13 1 22 8 24 22z" />
        <path d="M41 78c14-2 22-10 24-22-13 1-22 8-24 22z" />
        <path d="M41 58c-13-3-19-11-20-22 12 2 19 9 20 22z" />
        <path d="M42 40c11-3 17-10 18-20-11 2-17 8-18 20z" />
        <path d="M43 22c-8-3-12-8-12-16 8 2 12 7 12 16z" />
      </g>
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.280-1.690-1.280-1.690-1.050-.710.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.250 3.360.960.100-.750.400-1.250.730-1.540-2.560-.290-5.250-1.280-5.250-5.690 0-1.260.450-2.290 1.190-3.090-.120-.290-.520-1.460.110-3.050 0 0 .970-.310 3.170 1.180a11 11 0 0 1 5.780 0c2.200-1.490 3.170-1.180 3.170-1.180.630 1.590.230 2.760.110 3.050.740.800 1.190 1.830 1.190 3.090 0 4.420-2.700 5.390-5.270 5.680.410.360.780 1.060.780 2.140v3.170c0 .310.210.660.800.550A11.500 11.500 0 0 0 12 .500z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20" {...props}>
      <path d="M20.45 20.45h-3.56v-5.570c0-1.330-.020-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460zM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130zM7.120 20.450H3.560V9h3.560zM22.220 0H1.770C.790 0 0 .770 0 1.730v20.540C0 23.230.790 24 1.770 24h20.450c.980 0 1.780-.770 1.780-1.730V1.730C24 .770 23.200 0 22.220 0z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

export function Planet(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="40" cy="28" r="15" />
      <path d="M26 33C10 40 4 47 7 50c4 4 22-2 41-13s30-23 26-27c-3-3-12-1-22 4" />
    </svg>
  );
}

export function Butterfly(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 40" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23 20C19 8 8 1 3 4c-5 4 2 14 11 16-8 2-11 9-7 13 5 4 13-3 16-13z" />
      <path d="M25 20C29 8 40 1 45 4c5 4-2 14-11 16 8 2 11 9 7 13-5 4-13-3-16-13z" opacity="0.8" />
      <path d="M24 12v18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** A small night-time campus silhouette for the Education card. */
export function Campus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 140" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M92 18l8-14 8 14v22h-16z" />
      <rect x="94" y="40" width="12" height="20" />
      <path d="M40 140V78l20-14 20 14v-8l20-12 20 12v8l20-14 20 14v62z" />
      <path d="M86 60h28v80H86z" />
      <circle cx="100" cy="52" r="3" fill="#100D16" />
      <g fill="#100D16" opacity="0.55">
        <rect x="50" y="90" width="6" height="10" rx="3" />
        <rect x="64" y="90" width="6" height="10" rx="3" />
        <rect x="130" y="90" width="6" height="10" rx="3" />
        <rect x="144" y="90" width="6" height="10" rx="3" />
        <rect x="95" y="80" width="10" height="16" rx="5" />
      </g>
      <path d="M0 140c6-26 14-34 18-34s8 10 10 34zM172 140c4-30 10-38 14-38s10 12 14 38z" />
    </svg>
  );
}

/** A jar of glowing stars for the Interests card. */
export function StarJar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 70 96" fill="none" aria-hidden="true" {...props}>
      <path d="M22 10h26v8c10 4 16 12 16 24v40a10 10 0 0 1-10 10H16A10 10 0 0 1 6 82V42c0-12 6-20 16-24z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" />
      <rect x="19" y="4" width="32" height="8" rx="3" fill="currentColor" fillOpacity="0.5" />
      <g fill="#F4DFD1">
        <path d="M24 50l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z" />
        <path d="M45 62l2 4.2 4.6.7-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.7z" />
        <path d="M33 72l1.6 3.4 3.7.5-2.7 2.6.6 3.7-3.2-1.7-3.3 1.7.7-3.7-2.7-2.6 3.7-.5z" />
      </g>
    </svg>
  );
}

