import { 
  ServiceItem, 
  MedicineCategory, 
  Testimonial, 
  FAQItem, 
  GalleryImage, 
  HealthTip, 
  OfferItem,
  MedicineSearchItem
} from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 's1',
    title: 'Prescription Medicines',
    description: 'We dispense genuine prescription medications checked by our qualified staff. All pharmaceutical products are sourced from licensed distributors.',
    iconName: 'Pill',
    category: 'Medicines',
    details: ['Genuine Batch Verification', 'Cold-chain storage for vaccines', 'Detailed dosage explanation', 'Prescription safety checks']
  },
  {
    id: 's2',
    title: 'General Medicines (OTC)',
    description: 'A wide range of Over-The-Counter medicines for common ailments like colds, flu, allergies, pain relief, and digestive health.',
    iconName: 'Sparkles',
    category: 'Medicines',
    details: ['Cough & Cold syrups', 'Pain relievers', 'Antacids & Laxatives', 'Allergy medications']
  },
  {
    id: 's3',
    title: 'Health Supplements',
    description: 'Boost your wellness with our extensive range of vitamins, minerals, protein supplements, and natural wellness products.',
    iconName: 'ShieldPlus',
    category: 'Wellness',
    details: ['Multivitamins & Minerals', 'Calcium & Vitamin D', 'Protein Powders', 'Ayurvedic health tonics']
  },
  {
    id: 's4',
    title: 'Baby Care Products',
    description: 'Comprehensive solutions for your baby\'s health and hygiene including food, formula, diapers, lotions, and gentle baby soaps.',
    iconName: 'Baby',
    category: 'Personal Care',
    details: ['Baby formulas (Cerelac, Lactogen)', 'Premium diapers', 'Baby skin care products', 'Baby feeding accessories']
  },
  {
    id: 's5',
    title: 'Personal Care Products',
    description: 'Daily hygiene, skin care, oral care, and hair care products from trusted national and international brands.',
    iconName: 'Heart',
    category: 'Personal Care',
    details: ['Medicated skin lotions', 'Oral hygiene (pastes, brushes)', 'Soaps & Sanitizers', 'Hair care essentials']
  },
  {
    id: 's6',
    title: 'Medical Equipment',
    description: 'Get essential diagnostic and home health monitoring equipment to keep track of your and your family\'s vital stats.',
    iconName: 'Activity',
    category: 'Equipment',
    details: ['Digital Blood Pressure Monitors', 'Glucometers & Test Strips', 'Nebulizers', 'Pulse Oximeters']
  },
  {
    id: 's7',
    title: 'Surgical Supplies',
    description: 'Hospital-grade disposable surgical products and wound dressings for clinical as well as home care needs.',
    iconName: 'Scissors',
    category: 'Surgical',
    details: ['Sterile Bandages & Gauzes', 'Surgical Gloves & Masks', 'Antiseptic Solutions (Dettol, Savlon)', 'Adhesive Tapes']
  },
  {
    id: 's8',
    title: 'First Aid Products',
    description: 'Ready-to-use first aid kits and items for instant emergency treatment of small cuts, burns, or sprains.',
    iconName: 'BriefcaseMedical',
    category: 'Surgical',
    details: ['Pre-made First Aid Kits', 'Burn creams & ointments', 'Antiseptic creams', 'Instant cold packs']
  },
  {
    id: 's9',
    title: 'Diabetic Care',
    description: 'Specialized products for diabetes management, including diabetic sweeteners, sugar-free snacks, and foot care lotions.',
    iconName: 'Activity',
    category: 'Wellness',
    details: ['Insulin syringes & pens', 'Sugar-free powders', 'Diabetic footwear guides', 'Continuous glucose supplies']
  },
  {
    id: 's10',
    title: 'Healthcare Essentials',
    description: 'Your everyday general items that promote clean, safe, and wholesome living environment for your loved ones.',
    iconName: 'CheckCircle',
    category: 'Wellness',
    details: ['Adult diapers', 'Disinfectant sprays', 'Face masks & shields', 'Thermometers']
  }
];

export const categoriesData: MedicineCategory[] = [
  {
    id: 'c1',
    name: 'Tablets',
    iconName: 'Tablet',
    description: 'Solid oral medications for pain, fever, infections, and chronic ailments.',
    count: '500+ Items',
    popularItems: ['Paracetamol 650mg', 'Pantocid 40mg', 'Montair-LC', 'Amoxyclav 625']
  },
  {
    id: 'c2',
    name: 'Capsules',
    iconName: 'Database',
    description: 'Gelatin capsules containing powders, granules, or liquid medicines.',
    count: '350+ Items',
    popularItems: ['Becosules', 'Rabicip-D', 'Becadexamin', 'Omeprazole 20mg']
  },
  {
    id: 'c3',
    name: 'Syrups',
    iconName: 'FlameKindling',
    description: 'Liquid remedies for pediatric care, coughs, colds, and nutritional support.',
    count: '250+ Items',
    popularItems: ['Grilinctus Syrup', 'Ascoril LS', 'Gelusil Antacid', 'Aptivate']
  },
  {
    id: 'c4',
    name: 'Injections',
    iconName: 'Syringe',
    description: 'Critical care, vaccines, insulin, and emergency IV medications stored safely.',
    count: '120+ Items',
    popularItems: ['Insulin Mixtard', 'Monocef 1g Injection', 'Neurobion Forte', 'Dynapar AQ']
  },
  {
    id: 'c5',
    name: 'Medical Equipment',
    iconName: 'MonitorHeart',
    description: 'Home diagnosis and assistive tools like monitors, walking aids, and oximeters.',
    count: '45+ Items',
    popularItems: ['Omron BP Monitor', 'Accu-Chek Instant', 'Mesh Nebulizer', 'Digital Thermometer']
  },
  {
    id: 'c6',
    name: 'Protein Supplements',
    iconName: 'Dumbbell',
    description: 'Fitness proteins, pediatric nutrition shakes, and diabetic supplement drinks.',
    count: '80+ Items',
    popularItems: ['Ensure Diabetes Care', 'Protinex Original', 'Pediasure', 'Optimum Nutrition']
  },
  {
    id: 'c7',
    name: 'Vitamins & Minerals',
    iconName: 'ShieldAlert',
    description: 'Immunity pills, bone fortifiers, and nerve revitalization formulas.',
    count: '150+ Items',
    popularItems: ['Zincovit', 'Limcee Vitamin C', 'Shelcal 500', 'Evion 400']
  },
  {
    id: 'c8',
    name: 'Skin Care',
    iconName: 'Sparkles',
    description: 'Dermatologically tested medicated soaps, acne gels, and moisturizers.',
    count: '180+ Items',
    popularItems: ['Cetaphil Cleanser', 'Acne-UV Gel SPF 50', 'Betadine Ointment', 'Calamine Lotion']
  },
  {
    id: 'c9',
    name: 'Baby Products',
    iconName: 'Baby',
    description: 'Gentle infant baby powders, wipes, and nutrient cereals.',
    count: '140+ Items',
    popularItems: ['Himalaya Baby Powder', 'Cerelac Stage 1', 'Sebamed Baby Wash', 'Johnson\'s Wipes']
  },
  {
    id: 'c10',
    name: 'Personal Hygiene',
    iconName: 'HeartHandshake',
    description: 'Daily antiseptic soaps, handwashes, and sanitizer gels.',
    count: '95+ Items',
    popularItems: ['Dettol Liquid Handwash', 'Lifebuoy Soap', 'Savlon Sanitizer', 'Whisper Ultra']
  },
  {
    id: 'c11',
    name: 'Orthopedic Support',
    iconName: 'Accessibility',
    description: 'Knee supports, lumbar belts, cervical collars, and ankle braces.',
    count: '60+ Items',
    popularItems: ['Flamingo Lumbar Belt', 'Knee Cap Elastic', 'Cervical Collar', 'Ankle Binder']
  },
  {
    id: 'c12',
    name: 'Diabetic Care',
    description: 'Test strips, blood sugar kits, and customized sugar control drops.',
    iconName: 'Activity',
    count: '75+ Items',
    popularItems: ['Accu-Chek Active Strips', 'OneTouch Select Test Strips', 'SugarFree Gold', 'Diabecon']
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Kumar Singh',
    role: 'Local Resident, Tekari',
    rating: 5,
    text: 'Niraj Medical Store has been my family\'s first choice for over 5 years. They always have 100% genuine medicines and are extremely helpful. If a specific medicine is unavailable, they arrange it within 24 hours. Truly professional and trustworthy!',
    date: '2026-05-14',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't2',
    name: 'Dr. Amitabh Verma',
    role: 'Consulting Physician, Tekari Hospital',
    rating: 5,
    text: 'I always recommend Niraj Medical Store to my patients because of their proper storage facilities (crucial for temperature-sensitive drugs like insulin) and verified medicines. The staff is knowledgeable and understands prescription requirements thoroughly.',
    date: '2026-06-02',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't3',
    name: 'Pooja Kumari',
    role: 'Teacher, Tekari Girls High School',
    rating: 5,
    text: 'What I appreciate most is their easy WhatsApp Ordering service! I just send a photo of my parents\' prescription and they keep everything packed and ready. It saves me so much time. Plus, they offer highly reasonable prices.',
    date: '2026-06-18',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't4',
    name: 'Manoj Prasad',
    role: 'Retired Government Officer',
    rating: 5,
    text: 'Managing chronic conditions like diabetes and blood pressure is expensive. Niraj Medical Store offers very competitive rates and seasonal discounts on monthly medicines. Their service is extremely fast and polite.',
    date: '2026-06-25',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't5',
    name: 'Sunita Devi',
    role: 'Home Maker, Khachiya Road',
    rating: 5,
    text: 'They carry an excellent inventory of baby care and skin care products. I buy cerelac, infant wipes, and pediatric vitamins from here regularly. It is incredibly convenient to have such a reliable shop so close to our home.',
    date: '2026-07-01',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't6',
    name: 'Deepak Mishra',
    role: 'Business Owner, Tekari Bazar',
    rating: 5,
    text: 'During a late-night emergency, their quick support on WhatsApp and clear responsiveness saved our day. They helped us locate the critical injection quickly and guided us step-by-step. Exceptional customer dedication!',
    date: '2026-07-04',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Are all the medicines sold at Niraj Medical Store genuine?',
    answer: 'Yes, absolutely. We source all our medications directly from authorized distributors and verified manufacturing representatives. We maintain stringent storage and quality checks for every single batch.',
    category: 'Medicines'
  },
  {
    id: 'faq2',
    question: 'Can I order prescription medicines via WhatsApp?',
    answer: 'Yes, you can upload a photo of your valid doctor prescription through our WhatsApp order form or directly send it to our WhatsApp number. Our team will verify it and package your medicines accordingly.',
    category: 'Orders'
  },
  {
    id: 'faq3',
    question: 'Do you require a doctor\'s prescription for all medicines?',
    answer: 'A valid prescription is strictly required for schedule drugs (such as antibiotics, sedatives, insulin, and heavy pain relievers). Common Over-The-Counter (OTC) items, vitamins, and basic health supplements do not require a prescription.',
    category: 'Medicines'
  },
  {
    id: 'faq4',
    question: 'What are your working hours?',
    answer: 'Niraj Medical Store is open from Monday to Sunday, from 8:00 AM to 10:00 PM. We also have on-call emergency support available for urgent medicine requirements.',
    category: 'Store'
  },
  {
    id: 'faq5',
    question: 'Do you have home delivery services in Tekari?',
    answer: 'Yes, we offer nearby home delivery for monthly medical prescriptions and heavy packages within Tekari city limits. For urgent requests, please contact us on WhatsApp to check immediate rider availability.',
    category: 'Orders'
  },
  {
    id: 'faq6',
    question: 'How do you store sensitive medicines like insulin or vaccines?',
    answer: 'We have dedicated medical-grade refrigeration units with 24/7 power backup to store all cold-chain medications, vaccines, and insulin at the precise recommended temperatures (2°C to 8°C).',
    category: 'Medicines'
  },
  {
    id: 'faq7',
    question: 'Do you provide discounts on bulk monthly medicines?',
    answer: 'Yes, we offer attractive discounts on bulk monthly purchases for chronic treatments like Diabetes, Hypertension, and Heart Care. Please share your monthly list on WhatsApp to get the best discounted quote.',
    category: 'Store'
  },
  {
    id: 'faq8',
    question: 'Do you accept digital payments (UPI, Cards, Wallets)?',
    answer: 'Yes! We support all major digital payments, including GPay, PhonePe, Paytm, BHIM UPI, as well as Credit/Debit Cards and Cash at the counter.',
    category: 'Store'
  },
  {
    id: 'faq9',
    question: 'Can I return or exchange purchased medicines?',
    answer: 'Medicines can be exchanged or returned within 7 days of purchase, provided they are in sealed, undamaged original packaging and you have the original store invoice. Please note that cold-chain medicines, injections, and surgical items are non-returnable due to safety regulations.',
    category: 'Medicines'
  },
  {
    id: 'faq10',
    question: 'Do you rent or sell medical equipment like wheel chairs or BP monitors?',
    answer: 'We sell a wide range of premium health monitors (BP machines, Glucometers, Nebulizers, Oximeters). For specific larger equipment like wheelchairs or oxygen concentrators, please contact us directly so we can source or recommend options for you.',
    category: 'Equipment'
  }
];

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80',
    title: 'Modern Well-stocked Counter',
    category: 'store',
    description: 'Our hygienic, neatly labeled and professionally arranged medicine shelves for fast servicing.'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80',
    title: 'Genuine Quality Medicines',
    category: 'products',
    description: 'We stock medicines from reputable healthcare brands such as Cipla, Abbott, Lupin and Sun Pharma.'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbd96e?w=800&auto=format&fit=crop&q=80',
    title: 'Expert Pharmacy Desk',
    category: 'store',
    description: 'Qualified pharmacists analyzing and processing orders accurately following standards.'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&auto=format&fit=crop&q=80',
    title: 'Precision BP & Sugar Monitors',
    category: 'equipment',
    description: 'Diagnostic equipment like electronic BP dials, thermometers and glucometers from Omron.'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=800&auto=format&fit=crop&q=80',
    title: 'Baby Care & Essentials Section',
    category: 'products',
    description: 'Wide collections of safe pediatric formulas, premium soft diapers, and child healthcare essentials.'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&auto=format&fit=crop&q=80',
    title: 'Happy Verified Customer',
    category: 'customers',
    description: 'Serving the people of Tekari with high dedication, warmth and reasonable pricing everyday.'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1607619056574-7b8d304a3b34?w=800&auto=format&fit=crop&q=80',
    title: 'Surgical & Wound Dressing Care',
    category: 'equipment',
    description: 'Clinical grade sterile bandages, medical tapes, ointments, and immediate wound solutions.'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=800&auto=format&fit=crop&q=80',
    title: 'Wellness & Daily Health Supplements',
    category: 'products',
    description: 'Vitamins, high energy proteins, immunity defense complexes and natural herbal extracts.'
  }
];

export const healthTipsData: HealthTip[] = [
  {
    id: 'ht1',
    title: 'Understanding the Importance of the Medicine Cold-Chain',
    excerpt: 'Ever wondered why some medicines must reside in a refrigerator? Read about the essential refrigeration requirements of critical drugs.',
    content: 'Certain vital medications, particularly insulin, vaccine doses, monoclonal antibodies, and specific eye drops, are highly biological in nature. If they are exposed to temperatures outside the strict range of 2°C to 8°C, the active proteins can degrade rapidly, rendering the drug completely ineffective. At Niraj Medical Store, we operate continuous medical grade coolers with instant automated power backups to guarantee these items remain 100% active and safe for you.',
    category: 'Safety',
    readTime: '3 min read',
    date: 'Jul 04, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=80',
    author: 'Niraj Kumar (Owner)'
  },
  {
    id: 'ht2',
    title: '5 Crucial Questions to Ask Your Doctor Before Leaving With a Prescription',
    excerpt: 'Being informed about your medical prescription helps prevent common drug safety issues and improves healing speeds.',
    content: 'When prescribed a new medication, always confirm with your doctor or pharmacist: 1) What is the exact purpose of this pill? 2) Should it be consumed before or after food? 3) Are there any critical food items to avoid (like milk or citrus juices for specific antibiotics)? 4) What should I do if I miss a dose? and 5) Are there potential side effects that I should watch out for? Our qualified desk pharmacists are always ready to answer these questions during your visit.',
    category: 'Healthcare',
    readTime: '4 min read',
    date: 'Jun 28, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=500&auto=format&fit=crop&q=80',
    author: 'Pharmacy Desk Team'
  },
  {
    id: 'ht3',
    title: 'The Safe and Responsible Way to Store Household First-Aid Kits',
    excerpt: 'A properly stocked and safely kept first aid kit is your first line of defense during unexpected home injuries.',
    content: 'Always house your first aid supplies in a cool, dry, and easily accessible container, strictly out of reach of young children. Avoid storing it in highly humid bathrooms, which can degrade adhesive bandages and chemical compositions. Regularly audit the expiration dates on antiseptic creams, saline liquids, and sterile wipes at least once every 6 months. A baseline kit should include adhesive bandages, sterile gauze, medical tape, pain relievers, digital thermometer, and antiseptic lotion.',
    category: 'First Aid',
    readTime: '3 min read',
    date: 'Jun 15, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500&auto=format&fit=crop&q=80',
    author: 'Safety Coordinator'
  }
];

export const offersData: OfferItem[] = [
  {
    id: 'o1',
    title: 'First Order Discount',
    code: 'NIRAJNEW10',
    discount: '10% OFF',
    description: 'Get 10% flat off on prescription medicines on your first WhatsApp or in-store order.',
    validUntil: 'Aug 31, 2026',
    iconName: 'Sparkles'
  },
  {
    id: 'o2',
    title: 'Monthly Chronic Supply',
    code: 'CHRONIC15',
    discount: '15% OFF',
    description: 'Subscribe to monthly diabetes, hypertension, or heart medication refills for regular saving.',
    validUntil: 'Dec 31, 2026',
    iconName: 'Clock'
  },
  {
    id: 'o3',
    title: 'Baby Care & Diapers Bundle',
    code: 'BABYLOVE',
    discount: '₹150 OFF',
    description: 'Flat ₹150 off on combined purchase of baby diapers, feeding formula and body care above ₹1500.',
    validUntil: 'Sep 30, 2026',
    iconName: 'Baby'
  }
];

// Sample genuine medicines for dynamic search and availability check
export const sampleMedicines: MedicineSearchItem[] = [
  {
    id: 'm1',
    name: 'Paracetamol 650mg (Dolo 650)',
    category: 'Analgesics / Antipyretic',
    dosage: '1 tablet as advised by doctor (Max 4 tablets/day)',
    manufacturer: 'Micro Labs Ltd',
    requiresPrescription: false,
    priceEstimate: '₹30 per strip',
    availability: 'In Stock',
    description: 'Commonly used for fever, body ache, joint pain, and mild toothache.'
  },
  {
    id: 'm2',
    name: 'Metformin 500mg (Glycomet 500)',
    category: 'Anti-Diabetic',
    dosage: 'Take with breakfast or dinner as directed by physician',
    manufacturer: 'USV Private Ltd',
    requiresPrescription: true,
    priceEstimate: '₹22 per strip',
    availability: 'In Stock',
    description: 'First-line medication for the management of Type-2 diabetes mellitus.'
  },
  {
    id: 'm3',
    name: 'Pantoprazole 40mg (Pantocid)',
    category: 'Antacids & Anti-ulcerants',
    dosage: '1 tablet daily in morning, 30 mins before breakfast',
    manufacturer: 'Sun Pharmaceutical Industries',
    requiresPrescription: true,
    priceEstimate: '₹120 per strip',
    availability: 'In Stock',
    description: 'Reduces excess stomach acid secretion. Helps heal gastroesophageal reflux (GERD) and ulcers.'
  },
  {
    id: 'm4',
    name: 'Amoxycillin + Clavulanic Acid 625mg (Amoxyclav)',
    category: 'Antibiotics',
    dosage: 'Twice daily or as directed by doctor. Complete full course.',
    manufacturer: 'Abbott Healthcare',
    requiresPrescription: true,
    priceEstimate: '₹200 per strip',
    availability: 'In Stock',
    description: 'Broad-spectrum antibiotic used to treat bacterial infections of lungs, ears, sinuses, skin, and urinary tract.'
  },
  {
    id: 'm5',
    name: 'Montelukast + Levocetirizine (Montair-LC)',
    category: 'Anti-Allergics',
    dosage: '1 tablet daily at night or as recommended',
    manufacturer: 'Cipla Ltd',
    requiresPrescription: true,
    priceEstimate: '₹195 per strip',
    availability: 'In Stock',
    description: 'Provides relief from allergic rhinitis, sneezing, watery eyes, and runny nose.'
  },
  {
    id: 'm6',
    name: 'Omron Hem-7120 Blood Pressure Monitor',
    category: 'Medical Diagnostic Equipment',
    dosage: 'Refer manual. Sit calmly for 5 minutes before reading.',
    manufacturer: 'Omron Healthcare',
    requiresPrescription: false,
    priceEstimate: '₹1,990 per unit',
    availability: 'In Stock',
    description: 'Fully automatic, digital upper-arm blood pressure monitor with oscillometric detection.'
  },
  {
    id: 'm7',
    name: 'Accu-Chek Active Glucose Test Strips (50s)',
    category: 'Diabetic Diagnostic Supplies',
    dosage: 'For single use with Accu-Chek Active glucometer.',
    manufacturer: 'Roche Diabetes Care',
    requiresPrescription: false,
    priceEstimate: '₹975 per pack',
    availability: 'In Stock',
    description: 'Easy-to-use blood glucose monitoring test strips for diabetic sugar tracking.'
  },
  {
    id: 'm8',
    name: 'Himalaya Baby Powder (400g)',
    category: 'Baby Care & Essentials',
    dosage: 'Sprinkle onto hand and apply gently to baby skin.',
    manufacturer: 'Himalaya Wellness Company',
    requiresPrescription: false,
    priceEstimate: '₹240 per unit',
    availability: 'In Stock',
    description: 'Gentle, cooling formulation enriched with olive oil and almond oil for delicate baby skin.'
  },
  {
    id: 'm9',
    name: 'Becosules Capsules',
    category: 'Vitamins & Supplements',
    dosage: '1 capsule daily or as suggested by physician',
    manufacturer: 'Pfizer Ltd',
    requiresPrescription: false,
    priceEstimate: '₹45 per strip',
    availability: 'In Stock',
    description: 'Vitamin B-Complex with Vitamin C capsules. Improves energy levels, hair health, and mouth ulcers.'
  },
  {
    id: 'm10',
    name: 'Dettol Liquid Antiseptic (500ml)',
    category: 'First Aid & Surgical Supplies',
    dosage: 'Dilute with water before using on cuts/wounds or household.',
    manufacturer: 'Reckitt Benckiser',
    requiresPrescription: false,
    priceEstimate: '₹225 per unit',
    availability: 'In Stock',
    description: 'Highly effective antiseptic liquid that protects against disease-causing germs.'
  },
  {
    id: 'm11',
    name: 'Lactogen 1 Infant Formula (400g)',
    category: 'Baby Care & Essentials',
    dosage: 'Prepare strictly according to age chart on pack.',
    manufacturer: 'Nestle India Ltd',
    requiresPrescription: false,
    priceEstimate: '₹410 per pack',
    availability: 'In Stock',
    description: 'Spray-dried infant formula with probiotics for babies from birth up to 6 months.'
  },
  {
    id: 'm12',
    name: 'Telmisartan 40mg (Telma 40)',
    category: 'Cardiovascular / Anti-Hypertensive',
    dosage: 'Take daily at same time, with or without food',
    manufacturer: 'Glenmark Pharmaceuticals',
    requiresPrescription: true,
    priceEstimate: '₹68 per strip',
    availability: 'In Stock',
    description: 'Lowers high blood pressure to prevent strokes, heart attacks, and kidney failures.'
  },
  {
    id: 'm13',
    name: 'Atorvastatin 10mg (Atorva 10)',
    category: 'Cholesterol Regulating',
    dosage: 'Usually taken at night with dinner or before bed',
    manufacturer: 'Zydus Healthcare',
    requiresPrescription: true,
    priceEstimate: '₹75 per strip',
    availability: 'In Stock',
    description: 'Statin medication to lower bad LDL cholesterol and triglycerides in blood.'
  },
  {
    id: 'm14',
    name: 'Volini Pain Relief Gel (50g)',
    category: 'Analgesics / Topical relief',
    dosage: 'Massage gently over painful joint or muscle 3-4 times a day',
    manufacturer: 'Sun Pharmaceutical Industries',
    requiresPrescription: false,
    priceEstimate: '₹145 per tube',
    availability: 'In Stock',
    description: 'Quick-absorbing gel with Diclofenac and Methyl Salicylate for back, neck, and joint pain.'
  },
  {
    id: 'm15',
    name: 'Cetaphil Gentle Skin Cleanser (125ml)',
    category: 'Skin Care / Medicated',
    dosage: 'Apply to face, massage gently, rinse with water or wipe off.',
    manufacturer: 'Galderma India',
    requiresPrescription: false,
    priceEstimate: '₹335 per unit',
    availability: 'In Stock',
    description: 'Dermatologist recommended non-irritating, ultra-gentle facial cleanser for sensitive skin.'
  }
];
