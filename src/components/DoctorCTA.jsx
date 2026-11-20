// DoctorCTA: Orange background with doctor photo at top, text + button below
export default function DoctorCTA({ setActivePage }) {
  return (
    <section style={{ backgroundColor: '#E8A020' }} className="relative overflow-hidden">
      {/* Doctor photo — centered, emerging from top */}
      <div className="flex justify-center" style={{ paddingTop: '10px' }}>
        <div
          className="relative overflow-hidden shadow-xl"
          style={{ width: '200px', height: '260px', borderRadius: '50% 50% 0 0' }}
        >
          <img
            src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=520&fit=crop&crop=top&auto=format&q=80"
            alt="Dr. Archana Bhat"
            className="w-full h-full object-cover object-top"
            onError={e => {
              e.target.onerror = null;
              // Fallback to a different doctor image
              e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=520&fit=crop&crop=top&auto=format&q=80';
            }}
          />
        </div>
      </div>

      {/* Text content */}
      <div className="px-6 pb-12 pt-6 text-center max-w-2xl mx-auto">
        <h2 className="text-[#1A1A2E] text-xl md:text-2xl font-black mb-3 leading-snug">
          Book An Appointment With The Doctor Today!
        </h2>
        <p className="text-[#1A1A2E]/75 text-sm md:text-base mb-8 leading-relaxed max-w-md mx-auto">
          Comprehensive Solutions For All Your Dental Needs. Most Trusted Team of Dentists in Bangalore with World Class Infrastructure.
        </p>
        <button
          onClick={() => setActivePage && setActivePage('contact')}
          className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest px-8 py-3.5 text-xs hover:opacity-90 transition-opacity duration-200"
          style={{ backgroundColor: '#1A1A2E', borderRadius: '4px' }}
        >
          BOOK AN APPOINTMENT →
        </button>
      </div>
    </section>
  );
}
