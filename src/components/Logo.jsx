import logoImg from '../assets/logo.png';

export default function Logo({ size = 60 }) {
  return (
    <div style={{
      width: size, height: size,
      background: '#ffffff',
      borderRadius: '12px',
      padding: '4px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <img
        src={logoImg}
        alt="Tattva Dental Care Logo"
        width={size - 8}
        height={size - 8}
        style={{ width: size - 8, height: size - 8, objectFit: 'contain', display: 'block' }}
      />
    </div>
  );
}
