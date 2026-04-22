/**
 * Configuración del sitio — Spa & Wellness EXPRESS.
 * One-pager: santuario boutique con rituales, terapeutas, filosofía y reservas.
 * Al clonar para un cliente nuevo, solo se modifica este archivo.
 */

export type RitualItem = {
  name: string;
  description: string;
  price: string;         // "$4,200"
  duration: string;      // "120 min"
  tags?: ("signature" | "nuevo" | "popular" | "prenatal" | "pareja" | "mensual")[];
  imageUrl?: string;
};

export type RitualCategory = {
  title: string;
  icon: string;
  description?: string;
  items: RitualItem[];
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  source?: string;
};

export type BusinessHours = {
  label: string;
  hours: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Therapist = {
  name: string;
  title: string;
  years: number;
  specialties: string[];
  certifications: string;
  photoUrl: string;
  instagram?: string;
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    serviceType: string;           // "Spa & Wellness Boutique"
    priceRange: string;
  };
  legal: {
    companyLegalName: string;
    rfc?: string;
    privacyContactEmail: string;
  };
  theme: {
    brand: string;
    brandDark: string;
    brandLight: string;
    accent: string;
    accentSoft: string;
    surface: string;
    surfaceAlt: string;
  };
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    email: string;
    address: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
  };
  philosophy?: {
    eyebrow: string;
    title: string;
    body: string;
    imageUrl: string;
    ctaLabel: string;
  };
  hours: BusinessHours[];
  rituals: RitualCategory[];
  whyUs: WhyUsItem[];
  therapists: Therapist[];
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  booking: {
    enabled: boolean;
    advanceDaysSignature: number;    // 7-10 días signature
    advanceDaysIndividual: number;   // 3-4 días individuales
    policyText: string;
  };
  integrations: {
    booking: {
      provider: "mindbody" | "agendapro" | "whatsapp";
      url: string;
    };
    payments: { stripePublishableKey: string; shopifyStoreUrl: string };
    analytics: { googleAnalyticsId: string; metaPixelId: string };
    social: { instagram: string; instagramEmbedId: string; facebook: string };
  };
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
};

export const siteConfig: SiteConfig = {
  business: {
    name: "Sálaa Wellness",
    tagline: "Un santuario para regresar a ti",
    shortDescription:
      "Rituales para el cuerpo y el alma. Pausas diseñadas en un santuario boutique en el corazón de Juárez, CDMX.",
    yearsExperience: 11,
    serviceType: "Spa & Wellness Boutique",
    priceRange: "$$$",
  },
  legal: {
    companyLegalName: "Sálaa Wellness S.A. de C.V.",
    rfc: "SWE000000XX0",
    privacyContactEmail: "privacidad@salaawellness.mx",
  },
  theme: {
    brand: "#474747",
    brandDark: "#2b2b2b",
    brandLight: "#6b6b6b",
    accent: "#b5a79a",
    accentSoft: "#c8e3dd",
    surface: "#f0ebe3",
    surfaceAlt: "#fdfdfb",
  },
  contact: {
    whatsapp: "525598765432",
    whatsappDisplay: "+52 55 9876 5432",
    phone: "55 9876 5432",
    email: "hola@salaawellness.mx",
    address: "Av. Reforma 252, interior hotel boutique, Juárez, CDMX",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762!2d-99.167!3d19.431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzUxLjYiTiA5OcKwMTAnMDEuMiJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Reforma+252+Juarez+CDMX",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Santuario para Regresar a Ti",
    body: "Pausa. Aquí el tiempo cambia de ritmo. Cada ritual está diseñado para que el cuerpo recuerde cómo es el silencio. Para que la mente afloje. Para que regreses, por una hora o por tres, a ese lugar tuyo donde no hay prisa. No vendemos tratamientos. Diseñamos pausas.",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
    ctaLabel: "Reserva tu Ritual",
  },
  hours: [
    { label: "Lun - Vie", hours: "9:00 AM – 9:00 PM" },
    { label: "Sábado", hours: "8:00 AM – 9:00 PM" },
    { label: "Domingo", hours: "9:00 AM – 6:00 PM" },
  ],
  rituals: [
    {
      title: "Rituales Signature",
      icon: "lotus",
      description: "Experiencias curadas. Cada una, un viaje de principio a fin.",
      items: [
        { name: "Journey of Sensations", description: "Vapor aromático, masaje profundo, facial hidratante y té ceremonial. El clásico de la casa.", price: "$4,200", duration: "120 min", tags: ["signature", "popular"] },
        { name: "Ancient Ritual", description: "Baño de piedras calientes, exfoliación y aceite esencial. Calor profundo.", price: "$2,800", duration: "90 min", tags: ["signature"] },
        { name: "Couples Retreat", description: "Cabina doble, ritual a 4 manos, cena ligera y champagne.", price: "$8,500", duration: "150 min", tags: ["signature", "pareja"] },
        { name: "Executive Reset", description: "Masaje deep tissue, facial express y aromaterapia. Para los que no paran.", price: "$1,900", duration: "60 min", tags: ["signature"] },
        { name: "Prenatal Bloom", description: "Ritual diseñado para embarazadas (2do y 3er trimestre).", price: "$2,400", duration: "75 min", tags: ["signature", "prenatal"] },
        { name: "Full Moon Ritual", description: "Ritual energético y baño ceremonial. Cada luna llena.", price: "$3,200", duration: "100 min", tags: ["signature", "mensual"] },
      ],
    },
    {
      title: "Masajes",
      icon: "hands",
      items: [
        { name: "Relajación", description: "Presión suave y aromaterapia.", price: "$1,200", duration: "60 min" },
        { name: "Deep tissue", description: "Trabajo profundo en capas musculares.", price: "$1,400", duration: "60 min" },
        { name: "Descontracturante", description: "Enfocado en nudos y zonas de tensión.", price: "$1,500", duration: "75 min" },
        { name: "Drenaje linfático", description: "Técnica suave para circulación y retención.", price: "$1,600", duration: "75 min" },
        { name: "Ayurveda", description: "Abhyanga con aceite tibio medicado.", price: "$1,800", duration: "90 min" },
      ],
    },
    {
      title: "Faciales",
      icon: "leaf",
      items: [
        { name: "Hidratante", description: "Limpieza, ácido hialurónico, hidratación profunda.", price: "$1,400", duration: "60 min" },
        { name: "Antioxidante", description: "Vitamina C y extracto de té verde.", price: "$1,800", duration: "75 min" },
        { name: "Anti-edad", description: "Péptidos, retinol suave y masaje facial escultor.", price: "$2,800", duration: "90 min" },
        { name: "Limpieza profunda", description: "Extracciones manuales, mascarilla detox.", price: "$1,900", duration: "75 min" },
      ],
    },
    {
      title: "Corporales",
      icon: "flower",
      items: [
        { name: "Exfoliación corporal", description: "Sales minerales y aceite nutritivo.", price: "$1,600", duration: "60 min" },
        { name: "Envoltura", description: "Barro verde con algas marinas.", price: "$1,900", duration: "75 min" },
        { name: "Celulitis", description: "Técnica reafirmante con cafeína.", price: "$2,200", duration: "90 min" },
        { name: "Sauna + vapor aromático", description: "Acceso termal individual con aceites esenciales.", price: "$650", duration: "30 min" },
      ],
    },
  ],
  whyUs: [
    {
      title: "Rituales, no tratamientos",
      description: "Diseñamos experiencias completas. Cada ritual tiene inicio, desarrollo y cierre ceremonial.",
      icon: "lotus",
    },
    {
      title: "Terapeutas certificadas",
      description: "Cuatro mujeres formadas en Kerala, London, Bali y escuelas mexicanas de prestigio.",
      icon: "users",
    },
    {
      title: "Producto impecable",
      description: "Omorovicza, Tata Harper, aceites esenciales orgánicos. Sin fragancias sintéticas.",
      icon: "leaf",
    },
    {
      title: "El silencio como tratamiento",
      description: "Tu santuario dentro del santuario. Celulares en silencio, conversación sólo cuando la pides.",
      icon: "heart",
    },
  ],
  therapists: [
    {
      name: "Tania Olmedo",
      title: "Senior Therapist",
      years: 14,
      specialties: ["deep tissue", "ayurveda", "ritual ceremonial"],
      certifications: "Certificada en Kerala, India.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
      instagram: "@tania.wellness",
    },
    {
      name: "Alma Rivera",
      title: "Aromatherapist",
      years: 9,
      specialties: ["aromaterapia", "drenaje linfático", "prenatal"],
      certifications: "Certificación ESPA London.",
      photoUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
      instagram: "@alma.aroma",
    },
    {
      name: "Fernanda Castillo",
      title: "Facial Therapist",
      years: 11,
      specialties: ["facial anti-edad", "hydrafacial", "skincare"],
      certifications: "Certificada Tata Harper, Omorovicza.",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
      instagram: "@fer.skin",
    },
    {
      name: "Lucía Mendez",
      title: "Energy Healer",
      years: 7,
      specialties: ["reiki", "meditación guiada", "Full Moon ritual"],
      certifications: "Formada en Bali.",
      photoUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80",
      instagram: "@luz.ritual",
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200",
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200",
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200",
    "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1200",
    "https://images.unsplash.com/photo-1552693673-1bf958298935?w=1200",
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200",
  ],
  testimonials: [
    { name: "Carla M.", text: "Voy una vez al mes. Es mi forma de recordar que tengo cuerpo. El Journey of Sensations es mi preferido — salgo distinta.", rating: 5, source: "Google" },
    { name: "Renata O.", text: "Encontré un espacio donde por fin mi cabeza se calla. El silencio aquí se siente como abrigo.", rating: 5, source: "Google" },
    { name: "Daniela F.", text: "Llevé a mi esposo al Couples Retreat. No habíamos pausado en serio en años. Fue reconectar sin decir palabra.", rating: 5, source: "Instagram" },
  ],
  stats: [
    { label: "Años diseñando pausas", value: 11, suffix: "+" },
    { label: "Personas atendidas", value: 45000, suffix: "+" },
    { label: "Rituales curados", value: 18, suffix: "" },
  ],
  booking: {
    enabled: true,
    advanceDaysSignature: 10,
    advanceDaysIndividual: 4,
    policyText:
      "Cancelaciones con 24 horas de anticipación sin costo. Menos de 24 horas aplica 50% del ritual. No-show cubre el 100%. Depósito del 50% para rituales signature, 30% para individuales. Llega 15 minutos antes para prepararte.",
  },
  integrations: {
    booking: {
      provider: "mindbody",
      url: "https://clients.mindbodyonline.com/classic/ws?studioid=salaa",
      // PROD: conectar API Mindbody (mindbodyonline.com/developers) o AgendaPro
    },
    payments: { stripePublishableKey: "", shopifyStoreUrl: "" },
    analytics: { googleAnalyticsId: "", metaPixelId: "" },
    social: { instagram: "@salaa.wellness", instagramEmbedId: "", facebook: "" },
  },
  faqs: [
    {
      question: "¿Con cuánta anticipación debo reservar?",
      answer:
        "Recomendamos 7-10 días para rituales signature y 3-4 días para tratamientos individuales. En fechas especiales (luna llena, festivos) reserva con más tiempo.",
    },
    {
      question: "¿Cuál es la política de cancelación?",
      answer:
        "24 horas antes sin costo. Menos de 24 horas se cobra 50% del ritual. No-show cubre el 100%. Pedimos depósito del 50% para signature y 30% para individuales.",
    },
    {
      question: "¿Cuándo debo llegar?",
      answer:
        "15 minutos antes de tu cita. Ese tiempo es parte del ritual: té ceremonial, cambio de atuendo y preparación mental antes de entrar a cabina.",
    },
    {
      question: "¿Puedo usar el celular?",
      answer:
        "Es un espacio de silencio. Pedimos celular en silencio al entrar. El silencio aquí es tratamiento, no cortesía.",
    },
    {
      question: "¿Hay edad mínima?",
      answer:
        "16 años, excepto en horarios designados familiares. Para menores con alguna condición médica, consúltanos por WhatsApp.",
    },
    {
      question: "¿Contraindicaciones médicas?",
      answer:
        "En tu primera cita te pedimos un cuestionario pre-visita. Si estás embarazada solo aceptamos rituales prenatales en 2do y 3er trimestre con autorización médica.",
    },
  ],
  social: {
    instagram: "https://instagram.com/salaa.wellness",
    facebook: "https://facebook.com/salaa.wellness",
  },
};
