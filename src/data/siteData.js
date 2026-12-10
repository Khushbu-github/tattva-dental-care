// Image imports
import rootCanalImg from "../assets/Root Canal Treatment.jpg";
import invisalignImg from "../assets/Invisalign.jpg";
import teethOrthodonticsImg from "../assets/Teeth Orthodontics.jpg";
import crownsBridgesImg from "../assets/crowns and bridges.jpg";
import dentalImplantsImg from "../assets/dental implants.jpg";
import toothFillingsImg from "../assets/Tooth Coloured Fillings.jpg";
import laserTherapyImg from "../assets/Laser And Gum Therapy.jpg";
import fullMouthRehabImg from "../assets/Full Mouth Rehabilitation.jpg";
import scalingPolishingImg from "../assets/Scaling & Polishing.jpg";
import teethWhiteningImg from "../assets/Teeth Whitening.jpg";
import smileDesignImg from "../assets/Smile Designing.jpg";
import pediatricDentistryImg from "../assets/Pediatric Dentistry.jpg";
import wisdomTeethRemovalImg from "../assets/Wisdom Teeth Removal.jpg";
import heroImg from "../assets/hero.png";
import receptionAreaImg from "../assets/Reception Area.jpg";
import doctorConsultImg from "../assets/Doctor Consultation.jpg";
import rootCanalEquipImg from "../assets/Root Canal Equipment.jpg";


// ─── Instant-loading inline SVG gradient images (zero network, zero wait) ────
const svg = (label, c1, c2, icon = '🦷') => {
  const lines = label.split(' ');
  const y1 = lines.length > 2 ? 100 : 110;
  const lineH = 28;
  const textEls = lines.map((w, i) =>
    `<text x="200" y="${y1 + i * lineH}" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="white" opacity="0.95">${w}</text>`
  ).join('');
  const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">
<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
<rect width="400" height="260" fill="url(#g)"/>
<circle cx="340" cy="40" r="90" fill="rgba(255,255,255,0.07)"/>
<circle cx="60" cy="220" r="70" fill="rgba(255,255,255,0.05)"/>
<circle cx="200" cy="130" r="55" fill="rgba(255,255,255,0.08)"/>
<text x="200" y="78" text-anchor="middle" font-size="36">${icon}</text>
${textEls}
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
};

export const CLINIC_INFO = {
  name: "Tattva Dental Care",
  tagline: "Your gentle dental experience",
  doctor: "Dr. Archana Bhat (BDS, MDS)",
  phone: "+91-76761 04362",
  phoneRaw: "917676104362",
  email: "dr.archanasbhat@gmail.com",
  address: "#521, Tattva Dental Care, 2nd floor, 12th main road, padmanabhnagar , Bangalore, India, Karnataka",
  workingHours: "Mon – Sat: 10:30 AM – 09:00 PM (Sun Holiday)",
  qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://tattvadentalcare.in",
  designer: "Khushbu",
  copyrightYear: 2025,
};

export const TREATMENTS = [
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    image: rootCanalImg,
    description: "Root canal treatments are often done to relieve dental pain and save your teeth. Patients need root canal treatment when the infection reaches the living portion of the teeth called PULP. During root canal treatment, the pulp inside the tooth is cleaned, disinfected and the canals are sealed to prevent bacteria from entering."
  },
  {
    id: "invisalign",
    title: "Invisalign",
    image: invisalignImg,
    description: "Invisalign is a type of orthodontic treatment which uses clear aligners to help straighten your teeth without the use of the typical metal/ceramic braces. Invisalign involves wearing a series of custom-made clear plastic aligners that help move your teeth into the proper position."
  },
  {
    id: "teeth-orthodontics",
    title: "Teeth Orthodontics",
    image: teethOrthodonticsImg,
    description: "All smiles are unique and each patient has different requirements about their smile. In Orthodontics, the teeth are rearranged in a way to get the maximum functionality. Braces work by applying constant pressure on your teeth to gradually move them into their desired position."
  },
  {
    id: "crowns-bridges",
    title: "Crowns And Bridges",
    image: crownsBridgesImg,
    description: "Dental crown is a custom-made restoration that covers a tooth that has sustained significant loss of structure. They provide strength and improve the appearance of the teeth. A dental bridge fills a gap created by a missing tooth (or teeth)."
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    image: dentalImplantsImg,
    description: "Dental implants are the closest and strongest replacements to the natural teeth. One can think of dental implants as artificial tooth roots. When dental implants are placed in your jawbone, they bond with your natural bone."
  },
  {
    id: "tooth-coloured-fillings",
    title: "Tooth Coloured Fillings",
    image: toothFillingsImg,
    description: "Loss of teeth typically results from decay or external trauma. The decay is removed to prevent further spread. Advanced tooth coloured filling is placed to restore the function, integrity, and morphology of the missing tooth structure."
  },
  {
    id: "laser-gum-therapy",
    title: "Laser And Gum Therapy",
    image: laserTherapyImg,
    description: "If you have gum disease and mobile teeth, you will require a deeper scaling which is called 'root planing or curettage'. This is done through advanced painless laser therapy."
  },
  {
    id: "full-mouth-rehab",
    title: "Full Mouth Rehabilitation",
    image: fullMouthRehabImg,
    description: "Missing teeth can impact your ability to eat, speech, your overall look and self esteem. Dentures are removable oral appliances that replace missing teeth. There are many types of dentures, including full, partial and implant-supported dentures."
  },
  {
    id: "scaling-polishing",
    title: "Scaling & Polishing",
    image: scalingPolishingImg,
    description: "Scaling is used to remove the hard tartar and plaque on your teeth, which cannot be removed by simply brushing your teeth. The polishing stage helps to clean away stains from your teeth, which may have been caused by coffee, tea or red wine. This can also help reduce gum swelling and bleeding."
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    image: teethWhiteningImg,
    description: "Tooth whitening is the most popular cosmetic dental procedure, giving you a brighter and whiter smile. In-office whitening, may take 2 to 4 appointments depending on the severity of the stains/discoloration."
  },
  {
    id: "smile-designing",
    title: "Smile Designing",
    image: smileDesignImg,
    description: "A smile makeover is a process of improving the appearance of the smile through one or more cosmetic dentistry procedures, such as dental veneers, composite bonding and tooth implants."
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    image: pediatricDentistryImg,
    description: "Child dentistry is a specialized field dedicated to children's dental needs. We aim to engage both children and parents, providing guidance for lifelong oral health. Our commitment is to create positive dental experiences."
  },
  {
    id: "wisdom-teeth-removal",
    title: "Wisdom Teeth Removal",
    image: wisdomTeethRemovalImg,
    description: "Sometimes your wisdom tooth is not able to break through the gums because of lack of space in your jaw. It may also break partway through your gums, causing a flap of gum tissue to grow over them."
  }
];

// SVG icon paths for WHY_CHOOSE_US (inline SVGs)
export const WHY_CHOOSE_US = [
  {
    id: "zero-finance",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    title: "Zero Finance",
    text: "We offer easy ways to pay with 0% finance"
  },
  {
    id: "pain-free",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    title: "Pain Free Treatment",
    text: "Pain-Free Dentistry for nervous patients"
  },
  {
    id: "specialists",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    title: "Trained Specialists",
    text: "A highly-skilled team backed by state-of-the-art technology"
  },
  {
    id: "advanced-equipment",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    title: "Advanced Equipment",
    text: "State-of-the-art tools for precise and efficient treatments"
  },
  {
    id: "flexible-appointments",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    title: "Flexible Appointments",
    text: "Convenient scheduling options including evenings & Saturdays"
  },
  {
    id: "personalized-care",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    title: "Personalized Care",
    text: "Tailored dental solutions based on individual patient needs"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Bala Chandra",
    timeAgo: "Google Review",
    stars: 5,
    avatar: "https://ui-avatars.com/api/?name=Bala+Chandra&background=E67E22&color=fff&size=80",
    review: "I had severe tooth pain and needed a root canal. Dr. Archana made the procedure completely painless and explained every step. The treatment was done in a single sitting, and I was able to get back to normal without any discomfort. Truly the best dental care in Banashankari!"
  },
  {
    id: 2,
    name: "Tumma Mohith",
    timeAgo: "Google Review",
    stars: 5,
    avatar: "https://ui-avatars.com/api/?name=Tumma+Mohith&background=0F172A&color=fff&size=80",
    review: "I was nervous about getting my wisdom tooth removed, but the dentist at Tattva Dental Care made it a painless and smooth experience. The recovery was quick, and I didn't have any complications. Highly recommend their expertise!"
  },
  {
    id: 3,
    name: "Verified Patient",
    timeAgo: "Patient Review",
    stars: 5,
    avatar: "https://ui-avatars.com/api/?name=Patient+Review&background=11998e&color=fff&size=80",
    review: "Dr. Archana Bhat is very calm, listens carefully, and explains the dental issue clearly before proceeding. I underwent a delicate root canal treatment here — the clinic is hygienic, well-equipped, and the staff is welcoming."
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    category: "Orthodontics",
    readTime: "4 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Braces And Aligners In Banashankari & Padmanabhanagar",
    image: teethOrthodonticsImg,
    excerpt: "Discover the best orthodontic options available at Tattva Dental Care in Padmanabhanagar & Banashankari. Dr. Archana Bhat combines deep clinical expertise with a gentle, patient-first approach.",
    content: [
      "Crooked, crowded, or misaligned teeth do not just affect how your smile looks — they can also make brushing harder, trap plaque, and cause uneven bite pressure on your jaw.",
      "At Tattva Dental Care in Padmanabhanagar (serving Banashankari and South Bangalore), we offer a complete range of orthodontic solutions tailored to teens and adults, including precision metal braces, aesthetic tooth-coloured ceramic braces, and transparent removable aligners.",
      "Every orthodontic journey starts with a detailed clinical evaluation and digital smile assessment so you know the expected timeline, hygiene tips, and realistic outcome before beginning treatment."
    ],
    highlights: [
      "Choice of metal braces, ceramic braces, or clear aligners",
      "Customized bite alignment for both teens and adults",
      "Gentle adjustments with regular follow-up care"
    ]
  },
  {
    id: 2,
    category: "Restoration",
    readTime: "4 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Dental Crowns & Bridges In Padmanabhanagar",
    image: crownsBridgesImg,
    excerpt: "Learn how custom dental crowns and bridges restore strength, chewing comfort, and a natural look to damaged or missing teeth at our Padmanabhanagar clinic.",
    content: [
      "When a tooth is heavily decayed, cracked, or has undergone a root canal treatment, a dental crown acts like a protective helmet that restores full biting strength and prevents fractures.",
      "If one or more teeth are missing, a custom dental bridge anchors securely to neighbouring teeth to fill the gap, stopping nearby teeth from shifting out of alignment.",
      "We work with high-precision zirconia, all-ceramic, and porcelain-fused-to-metal restorations matched seamlessly to your natural tooth shade."
    ],
    highlights: [
      "Shade-matched ceramic and zirconia options for a natural look",
      "Protects root-canal treated and weakened teeth long-term",
      "Restores comfortable chewing and clear speech"
    ]
  },
  {
    id: 3,
    category: "Family Care",
    readTime: "3 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Padmanabhanagar & Banashankari's Trusted Family Dental Clinic",
    image: smileDesignImg,
    excerpt: "Tattva Dental Care is your neighbourhood family dental clinic in Padmanabhanagar, providing calm, ethical, and painless care for children, adults, and seniors.",
    content: [
      "Finding one dental clinic that everyone in the family feels comfortable visiting makes preventive oral care much easier. From a child's very first dental check-up to crowns, implants, and gum care for parents and grandparents, consistent follow-up protects smiles at every age.",
      "Led by Dr. Archana Bhat (BDS, MDS), Tattva Dental Care follows strict sterilization standards, transparent treatment discussions, and gentle chairside techniques designed especially for anxious patients.",
      "Our clinic is conveniently open Monday to Saturday from 10:30 AM to 9:00 PM (Sunday Holiday), making evening and Saturday appointments easy to schedule."
    ],
    highlights: [
      "Comprehensive care for kids, adults, and senior citizens",
      "Transparent diagnosis with zero unnecessary procedures",
      "Convenient Mon – Sat timings up to 9:00 PM"
    ]
  },
  {
    id: 4,
    category: "Implants",
    readTime: "5 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Why Choose Tattva Dental Care for Dental Implants",
    image: dentalImplantsImg,
    excerpt: "Find out why dental implants are the closest, strongest replacement for missing natural teeth — and how our careful planning delivers lasting comfort.",
    content: [
      "A dental implant replaces both the root and crown of a missing tooth. Placed gently into the jawbone, the biocompatible titanium post integrates with natural bone to support a strong, lifelike crown.",
      "Unlike removable dentures, implants do not slip while speaking or eating, and unlike traditional bridges, they do not require grinding down healthy adjacent teeth.",
      "At Tattva Dental Care, every implant case is planned carefully with bone and gum evaluation so your restoration feels natural and lasts for years with proper brushing and check-ups."
    ],
    highlights: [
      "Looks, feels, and functions like a natural tooth",
      "Preserves jawbone health and prevents neighbouring teeth from shifting",
      "Safe, planned placement under local anaesthesia"
    ]
  },
  {
    id: 5,
    category: "Invisalign",
    readTime: "4 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Clear Aligners & Invisalign Treatment In Banashankari",
    image: invisalignImg,
    excerpt: "Straighten your teeth discreetly without metal wires or brackets using custom clear aligners guided by Dr. Archana Bhat.",
    content: [
      "Many working professionals and college students put off fixing gaps or crowded teeth because they want to avoid visible metal braces. Clear aligners solve this with nearly invisible, smooth trays custom-moulded to your teeth.",
      "Because aligners are removable, you can enjoy your favourite foods without restrictions and brush and floss normally throughout your treatment.",
      "Book a consultation at Tattva Dental Care to check whether clear aligners are the right fit for your bite and smile goals."
    ],
    highlights: [
      "Virtually invisible trays — ideal for professionals and students",
      "Removable for eating, brushing, and flossing easily",
      "Smooth, comfortable fit without sharp brackets or wires"
    ]
  },
  {
    id: 6,
    category: "Root Canal",
    readTime: "4 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Gentle & Painless Root Canal Treatment In Padmanabhanagar",
    image: rootCanalImg,
    excerpt: "Save an infected or aching tooth comfortably. Dr. Archana Bhat combines precision rotary endodontics with a calm, gentle, pain-free approach.",
    content: [
      "Deep tooth decay, cracks, or trauma can allow bacteria to reach the soft pulp inside your tooth, causing severe toothache or sensitivity to hot and cold.",
      "Root canal treatment relieves that pain while saving your natural tooth. Under effective local anaesthesia, the infected pulp is gently cleaned, disinfected with modern rotary instruments, and sealed to prevent reinfection.",
      "In many cases, root canal therapy can be completed comfortably in minimal sittings, followed by a protective crown so you can chew worry-free."
    ],
    highlights: [
      "Performed under effective local anaesthesia for a pain-free experience",
      "Saves your natural tooth instead of extracting it",
      "Step-by-step explanation so nervous patients stay completely relaxed"
    ]
  },
  {
    id: 7,
    category: "Pediatric",
    readTime: "3 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Friendly & Painless Dental Care for Kids",
    image: pediatricDentistryImg,
    excerpt: "Early positive dental visits build lifelong healthy habits. Discover how we make check-ups comfortable and stress-free for children.",
    content: [
      "Baby teeth hold space for permanent teeth and help children chew properly and speak clearly. Early check-ups help spot small cavities or alignment concerns before they ever become painful.",
      "At Tattva Dental Care, we take time to build trust with young patients using gentle explanations and a calm, welcoming chairside manner — helping children look forward to dental visits without fear.",
      "Services for kids include preventive check-ups, fluoride protection, pit-and-fissure sealants, and gentle tooth-coloured fillings."
    ],
    highlights: [
      "Calm, kid-friendly approach that reduces dental anxiety",
      "Preventive sealants and fluoride care to stop cavities early",
      "Practical brushing and diet guidance for parents"
    ]
  },
  {
    id: 8,
    category: "Laser",
    readTime: "4 min read",
    author: "Dr. Archana Bhat (BDS, MDS)",
    title: "Modern Painless Laser Dentistry In Padmanabhanagar",
    image: laserTherapyImg,
    excerpt: "Experience gentler gum treatments and faster healing at Tattva Dental Care using modern dental laser technology.",
    content: [
      "Modern dental lasers allow precise treatment of gum infections, deep periodontal pockets, and minor soft-tissue procedures with minimal bleeding and significantly less post-treatment discomfort.",
      "Because laser energy gently disinfects as it works, many gum procedures heal faster and often require little to no sutures.",
      "If you notice bleeding gums, persistent bad breath, or gum swelling, an early laser and scaling evaluation can help protect your gums and supporting bone."
    ],
    highlights: [
      "Minimally invasive gum therapy with faster recovery",
      "Reduced bleeding, swelling, and chairside discomfort",
      "Effective bacterial reduction for healthier gums"
    ]
  }
];

export const GALLERY_ITEMS = [
  { title: "Modern Operatory & Dental Chair", image: heroImg, category: "Clinic Interior" },
  { title: "Welcoming Reception Area", image: receptionAreaImg, category: "Lobby" },
  { title: "Dr. Archana Bhat Consultations", image: doctorConsultImg, category: "Doctor" },
  { title: "Root Canal Equipment", image: rootCanalEquipImg, category: "Equipment" },
  { title: "Precision Dental Implant Technology", image: dentalImplantsImg, category: "Treatments" },
  { title: "Scaling & Polishing Suite", image: scalingPolishingImg, category: "Treatments" },
  { title: "Cosmetic Teeth Whitening", image: teethWhiteningImg, category: "Cosmetic" },
  { title: "Orthodontic Braces & Aligners", image: teethOrthodonticsImg, category: "Orthodontics" },
  { title: "Painless Laser Therapy", image: laserTherapyImg, category: "Technology" },
  { title: "Clear Invisalign Trays", image: invisalignImg, category: "Orthodontics" },
  { title: "Smile Design Makeovers", image: smileDesignImg, category: "Cosmetic" },
  { title: "Pediatric Dentistry Room", image: pediatricDentistryImg, category: "Pediatric" },
];
