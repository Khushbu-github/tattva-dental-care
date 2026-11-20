import About from '../components/About';
import DoctorSection from '../components/DoctorSection';
import WhyChooseUs from '../components/WhyChooseUs';

function PageBanner({ title, breadcrumb }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg,#0F172A,#1E293B)',
      padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle,rgba(230,126,34,0.1) 0%,transparent 65%)', pointerEvents:'none' }} />
      <p style={{ color:'#E67E22', fontSize:'12px', fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', marginBottom:'10px' }}>{breadcrumb}</p>
      <h1 style={{ color:'white', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:900, margin:0 }}>{title}</h1>
      <div style={{ width:'56px', height:'3px', background:'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius:'99px', margin:'18px auto 0' }} />
    </div>
  );
}

export default function AboutPage({ setActivePage }) {
  return (
    <>
      <PageBanner title="About Us" breadcrumb="Home › About Us" />
      <About onReadMoreClick={() => setActivePage('contact')} />
      <WhyChooseUs />
      <DoctorSection onBookClick={() => setActivePage('contact')} />
    </>
  );
}
