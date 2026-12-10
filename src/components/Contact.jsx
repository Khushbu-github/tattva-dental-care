import { useState, useEffect, useRef } from 'react';
import { CLINIC_INFO } from '../data/siteData';

const STEPS = [
  { label: 'Your Details', fields: ['name', 'phone'] },
  { label: 'Treatment', fields: ['email', 'treatment'] },
  { label: 'Message', fields: ['message'] },
];

function Field({ type = 'text', placeholder, value, onChange, error, as, rows }) {
  const cls = {
    width: '100%', padding: '13px 16px', fontSize: '14px', background: '#F8FAFC',
    border: `1.5px solid ${error ? '#f87171' : '#E2E8F0'}`, borderRadius: '10px',
    outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'inherit', color: '#0F172A', resize: 'vertical',
  };
  const handlers = {
    onFocus: e => { e.target.style.borderColor = '#E67E22'; e.target.style.boxShadow = '0 0 0 3px rgba(230,126,34,0.12)'; },
    onBlur: e => { e.target.style.borderColor = error ? '#f87171' : '#E2E8F0'; e.target.style.boxShadow = 'none'; },
  };
  return (
    <div style={{ width: '100%' }}>
      {as === 'textarea'
        ? <textarea placeholder={placeholder} value={value} onChange={onChange} rows={rows || 4} style={cls} {...handlers} />
        : <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={cls} {...handlers} />}
      {error && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', email: '', treatment: '', message: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const set = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

  const validate = (fields) => {
    const e = {};
    if (fields.includes('name') && !form.name.trim()) e.name = 'Full name is required';
    if (fields.includes('phone') && !form.phone.trim()) e.phone = 'Phone number is required';
    if (fields.includes('email') && !form.email.trim()) e.email = 'Email is required';
    else if (fields.includes('email') && form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const next = () => {
    const e = validate(STEPS[step].fields);
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    if (step < STEPS.length - 1) { setStep(s => s + 1); return; }
    // Final step — send to WhatsApp
    const msg = encodeURIComponent(
      `Hi, I'd like to book an appointment at Tattva Dental Care.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nTreatment: ${form.treatment || 'Not specified'}\nMessage: ${form.message || 'None'}`
    );
    window.open(`https://wa.me/917676104362?text=${msg}`, '_blank');
    setDone(true);
  };

  const tiles = [
    { icon: <svg viewBox="0 0 24 24" fill="white" width="22" height="22"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>, label: 'Address', value: '#521, 2nd floor, 12th Main Road, Padmanabhanagar, Bangalore' },
    { icon: <svg viewBox="0 0 24 24" fill="white" width="22" height="22"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>, label: 'Call Us', value: '+91-76761 04362', href: `tel:${CLINIC_INFO.phoneRaw}` },
    { icon: <svg viewBox="0 0 24 24" fill="white" width="22" height="22"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>, label: 'Email', value: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
    { icon: <svg viewBox="0 0 24 24" fill="white" width="22" height="22"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>, label: 'Hours', value: 'Mon – Sat: 10:30 AM – 09:00 PM (Sun Holiday)' },
  ];

  return (
    <section id="contact">
      {/* Dark banner */}
      <div style={{ background: 'linear-gradient(135deg,#0F172A,#1E293B)', padding: '64px 24px', textAlign: 'center' }}>
        <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>GET IN TOUCH</p>
        <h2 style={{ color: 'white', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, margin: '0 0 10px' }}>Book Your Appointment</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px' }}>Don't know where to start? We'll guide you.</p>
      </div>

      {/* Main 2-col */}
      <div className="contact-main" style={{ background: 'white', padding: '72px 24px' }}>
        <div className="contact-grid" style={{ maxWidth: '1140px', margin: '0 auto', alignItems: 'start' }}>

          {/* Left — location info */}
          <div className="contact-info">
            <h3 style={{ color: '#0F172A', fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>Find Us Here</h3>
            <p className="contact-intro-desc" style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7, marginBottom: '28px' }}>
              If you're looking for any of our treatments, please contact us and we will get back to you shortly.
            </p>

            {/* Detail rows */}
            <div className="contact-details" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: 'Location', val: CLINIC_INFO.address },
                { label: 'Phone', val: CLINIC_INFO.phone, href: `tel:${CLINIC_INFO.phoneRaw}` },
                { label: 'Email', val: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
                { label: 'Hours', val: CLINIC_INFO.workingHours },
              ].map(d => (
                <div key={d.label} className="contact-detail-row" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div className="contact-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E67E22', marginTop: '6px', flexShrink: 0 }} />
                  <div>
                    <span style={{ fontWeight: 700, color: '#0F172A', fontSize: '13px' }}>{d.label}: </span>
                    {d.href
                      ? <a href={d.href} style={{ color: '#475569', fontSize: '13px', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color='#E67E22'} onMouseLeave={e => e.target.style.color='#475569'}>{d.val}</a>
                      : <span style={{ color: '#475569', fontSize: '13px' }}>{d.val}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — multi-step form */}
          <div className="contact-form-card" style={{ background: '#F8FAFC', borderRadius: '24px', padding: '36px', boxShadow: '0 4px 32px rgba(15,23,42,0.07)', border: '1px solid rgba(15,23,42,0.06)', width: '100%' }}>
            {done ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ width: '72px', height: '72px', background: 'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', animation: 'scaleIn 0.4s ease' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" width="34" height="34"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h4 style={{ color: '#16a34a', fontWeight: 800, fontSize: '1.4rem', marginBottom: '8px' }}>Thank You!</h4>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7 }}>Your appointment request has been submitted. We'll contact you shortly on <strong>{form.phone}</strong>.</p>
                <button onClick={() => { setDone(false); setStep(0); setForm({ name:'', phone:'', email:'', treatment:'', message:'' }); }}
                  className="btn-gold" style={{ marginTop: '24px', fontSize: '14px' }}>Book Another →</button>
              </div>
            ) : (
              <>
                <p style={{ color: '#E67E22', fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', marginBottom: '6px' }}>ENQUIRE NOW</p>
                <h3 style={{ color: '#0F172A', fontSize: '1.4rem', fontWeight: 800, marginBottom: '20px' }}>Book An Appointment</h3>

                {/* Progress bar */}
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    {STEPS.map((s, i) => (
                      <span key={s.label} style={{ fontSize: '11px', fontWeight: 700, color: i <= step ? '#E67E22' : '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</span>
                    ))}
                  </div>
                  <div style={{ height: '5px', background: '#E2E8F0', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', width: `${((step + 1) / STEPS.length) * 100}%`, transition: 'width 0.4s ease' }} />
                  </div>
                </div>

                {/* Step fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                  {step === 0 && <>
                    <Field placeholder="Your full name *" value={form.name} onChange={set('name')} error={errors.name} />
                    <Field type="tel" placeholder="Phone number *" value={form.phone} onChange={set('phone')} error={errors.phone} />
                  </>}
                  {step === 1 && <>
                    <Field type="email" placeholder="Email address *" value={form.email} onChange={set('email')} error={errors.email} />
                    <Field placeholder="Which treatment?" value={form.treatment} onChange={set('treatment')} />
                  </>}
                  {step === 2 && <>
                    <Field as="textarea" placeholder="Your message (optional)" value={form.message} onChange={set('message')} rows={5} />
                  </>}
                </div>

                {/* Nav buttons */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  {step > 0 && (
                    <button onClick={() => setStep(s => s - 1)}
                      style={{ padding: '13px 22px', borderRadius: '50px', border: '1.5px solid #E2E8F0', background: 'none', color: '#64748b', fontWeight: 600, fontSize: '14px', cursor: 'pointer', flex: 1 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor='#E67E22'; e.currentTarget.style.color='#E67E22'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor='#E2E8F0'; e.currentTarget.style.color='#64748b'; }}
                    >← Back</button>
                  )}
                  <button onClick={() => {
                    const e = validate(STEPS[step].fields);
                    if (Object.keys(e).length) { setErrors(e); return; }
                    setErrors({});
                    if (step < STEPS.length - 1) { setStep(s => s + 1); return; }
                    // Last step — open WhatsApp
                    const msg = encodeURIComponent(
                      `Hi, I'd like to book an appointment at Tattva Dental Care.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nTreatment: ${form.treatment || 'Not specified'}\nMessage: ${form.message || 'None'}`
                    );
                    window.open(`https://wa.me/917676104362?text=${msg}`, '_blank');
                    setDone(true);
                  }}
                    className="btn-gold"
                    style={{ flex: step > 0 ? 2 : 1, fontSize: '14px', textAlign: 'center', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    {step < STEPS.length - 1 ? 'Next Step →' : (
                      <>
                        <svg viewBox="0 0 24 24" fill="white" width="16" height="16"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
                        Book Your Appointment
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp quick link */}
                <a href={`https://wa.me/${CLINIC_INFO.phoneRaw}?text=Hi, I'd like to book an appointment at Tattva Dental Care`} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '16px', color: '#25D366', fontSize: '13px', fontWeight: 600, textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.opacity='0.8'} onMouseLeave={e => e.currentTarget.style.opacity='1'}
                >
                  <svg viewBox="0 0 24 24" fill="#25D366" width="17" height="17"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
                  Or quick-book via WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Orange contact tiles */}
      <div className="contact-tiles-section" style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', padding: '56px 24px' }}>
        <div className="contact-tiles-grid" style={{ maxWidth: '1140px', margin: '0 auto' }}>
          {tiles.map(t => (
            <div key={t.label} style={{ textAlign: 'center', width: '100%', maxWidth: '280px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                {t.icon}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '6px' }}>{t.label}</p>
              {t.href
                ? <a href={t.href} style={{ color: 'white', fontSize: '14px', fontWeight: 600, textDecoration: 'none', lineHeight: 1.5 }}>{t.value}</a>
                : <p style={{ color: 'white', fontSize: '14px', fontWeight: 600, lineHeight: 1.5, margin: 0 }}>{t.value}</p>}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 56px;
        }
        .contact-tiles-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          justify-items: center;
        }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; gap: 36px; justify-items: center; }
          .contact-info { text-align: center; width: 100%; max-width: 520px; }
          .contact-intro-desc { text-align: justify !important; text-justify: inter-word; }
          .contact-detail-row { flex-direction: column !important; align-items: center !important; text-align: center !important; gap: 4px !important; }
          .contact-dot { margin-top: 0 !important; }
          .contact-form-card { max-width: 520px; }
          .contact-tiles-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .contact-main { padding: 52px 16px !important; }
          .contact-form-card { padding: 26px 18px !important; text-align: center; }
          .contact-tiles-section { padding: 44px 16px !important; }
          .contact-tiles-grid { grid-template-columns: 1fr; gap: 28px; }
        }
      `}</style>
    </section>
  );
}
