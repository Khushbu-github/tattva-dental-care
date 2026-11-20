export default function Logo({ size = 60 }) {
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg">
      <circle cx={r} cy={r} r={r-1} fill="#0F172A" />
      <circle cx={r} cy={r} r={r-4} fill="none" stroke="#E67E22" strokeWidth="1.5" />
      <defs>
        <path id={`ta${size}`} d={`M ${r * 0.28},${r} A ${r*0.72},${r*0.72} 0 0,1 ${r*1.72},${r}`} />
        <path id={`tb${size}`} d={`M ${r*0.38},${r+2} A ${r*0.62},${r*0.62} 0 0,0 ${r*1.62},${r+2}`} />
      </defs>
      <text fontSize={size*0.1} fontFamily="Poppins,sans-serif" fontWeight="700" fill="#E67E22" letterSpacing="0.8">
        <textPath href={`#ta${size}`} startOffset="50%" textAnchor="middle">TATTVA DENTAL CARE</textPath>
      </text>
      <text fontSize={size*0.082} fontFamily="Poppins,sans-serif" fontWeight="400" fill="#E67E22">
        <textPath href={`#tb${size}`} startOffset="50%" textAnchor="middle">gentle dental experience</textPath>
      </text>
      {/* Tooth icon center */}
      <g transform={`translate(${r-size*0.11},${r-size*0.17}) scale(${size/280})`}>
        <path d="M31 0C22.7 0 16 4.5 16 4.5S9.3 0 1 0C0.4 0 0 0.6 0 1.4c0 18.2 8 36 16 40 1 0.4 2 0 2.5-0.5C26.5 36 32 18 32 1.4 32 0.6 31.6 0 31 0z" fill="#E67E22"/>
      </g>
    </svg>
  );
}
