// Datos y constantes centralizadas del sitio. Editar aquí para actualizar contenido en toda la página.

export const WHATSAPP_LINK =
  "https://wa.me/522221865215?text=Hola%2C%20me%20gustar%C3%ADa%20cotizar%20un%20evento%20en%20Acrofest%20Sal%C3%B3n";

export const SITE = {
  name: "Acrofest Salón",
  url: "https://acrofestsalon.com",
  location: "San Pedro Cholula, Puebla",
  logo: "/logo/logosf.png",
  phoneDisplay: "+52 222 186 5215",
  phoneE164: "+522221865215",
  googleMapsUrl:
    "https://www.google.com/maps/place/SAL%C3%93N+ACROFEST/@19.0740134,-98.2683817,17z/data=!4m6!3m5!1s0x85cfc65e27ff6cb9:0x295e1d27c511629b!8m2!3d19.0740134!4d-98.2683817!16s%2Fg%2F1txy2pgj",
  googleMapsReviewsUrl: "https://maps.app.goo.gl/DmduKHP4i4AKDtDY7",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=19.0740134,-98.2683817&hl=es&z=17&output=embed",
  lat: 19.0740134,
  lng: -98.2683817,
  rating: "4.8/5",
  recommendPercentage: "97%",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Instalaciones", href: "#conoce" },
  { label: "Espacios", href: "#espacios" },
  { label: "Servicios", href: "#servicios" },
  { label: "Galería", href: "#galeria" },
  { label: "Videos", href: "#videos" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Ubicación", href: "#ubicacion" },
];

export type FeaturedVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Segundos a saltar al iniciar, para omitir la animación de intro de marca */
  startAt: number;
};

export const FEATURED_VIDEOS: FeaturedVideo[] = [
  {
    src: "/videos/horizontal/1.mp4",
    poster: "/videos/posters/1.jpg",
    title: "Nuestras instalaciones",
    description:
      "Un vistazo al salón, la pista y los espacios exteriores de Acrofest.",
    startAt: 9,
  },
  {
    src: "/videos/horizontal/2.mp4",
    poster: "/videos/posters/2.jpg",
    title: "Arreglos y mesa de postres",
    description:
      "Montajes, decoración y mesa de postres listos para sorprender a tus invitados.",
    startAt: 12,
  },
];

export const ABOUT_COPY = {
  paragraph:
    "¿Aún no encuentran un lugar de ensueño para celebrar su boda? Acrofest Salón es el escenario perfecto para ello, ya que cuenta con elegantes y modernas instalaciones, ideales para que su velada transcurra en un ambiente a la altura de tan especial fecha. El salón se encuentra en San Pedro Cholula, Puebla, con excelente accesibilidad y todas las garantías para que su fiesta sea majestuosa.",
  capacity:
    "Ofrecemos servicio de banquete de boda para un mínimo de 100 invitados y hasta un máximo de 550 invitados.",
};

export type SpaceItem = {
  icon: "building" | "music" | "chef" | "car";
  title: string;
  description: string;
};

export const SPACES: SpaceItem[] = [
  {
    icon: "building",
    title: "Salón amplio",
    description: "Espacio elegante con capacidad de 100 a 550 invitados.",
  },
  {
    icon: "music",
    title: "Pista de baile",
    description: "Pista central pensada para que la fiesta no pare.",
  },
  {
    icon: "chef",
    title: "Cocina para catering",
    description: "Área equipada para el servicio de banquete y catering.",
  },
  {
    icon: "car",
    title: "Estacionamiento",
    description: "Amplio estacionamiento para comodidad de tus invitados.",
  },
];

export type ServiceItem = {
  icon: "utensils" | "music2" | "sparkles" | "carFront" | "clipboardCheck";
  title: string;
  description: string;
  features: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    icon: "utensils",
    title: "Banquete",
    description: "Servicio de banquete para bodas de 100 a 550 invitados.",
    features: [
      "Menú personalizado a tu gusto",
      "Opciones vegetarianas y para niños",
      "Servicio de meseros incluido",
    ],
  },
  {
    icon: "music2",
    title: "Música",
    description: "Ambientación musical para cada momento de tu evento.",
    features: [
      "DJ profesional toda la noche",
      "Equipo de audio e iluminación",
      "Coordinación de momentos especiales",
    ],
  },
  {
    icon: "sparkles",
    title: "Decoración",
    description: "Montajes elegantes que transforman el salón a tu estilo.",
    features: [
      "Diseño floral y centros de mesa",
      "Iluminación ambiental a medida",
      "Mesa de postres y detalles",
    ],
  },
  {
    icon: "carFront",
    title: "Valet",
    description: "Servicio de valet parking para tus invitados.",
    features: [
      "Personal uniformado y asegurado",
      "Recepción y entrega ágil",
      "Cero preocupaciones para tus invitados",
    ],
  },
  {
    icon: "clipboardCheck",
    title: "Wedding planner",
    description: "Coordinación integral para que todo salga perfecto.",
    features: [
      "Asesoría desde la primera cita",
      "Timeline y logística del gran día",
      "Un solo punto de contacto",
    ],
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/gallery/img1.png", alt: "Mariachi y muñecos gigantes animando la fiesta en Acrofest Salón", width: 1554, height: 1012 },
  { src: "/gallery/img2.png", alt: "Pista de baile a máxima capacidad en Acrofest Salón", width: 1551, height: 1014 },
  { src: "/gallery/img3.png", alt: "Novios celebrando junto a sus invitados en Acrofest Salón", width: 1420, height: 1108 },
  { src: "/gallery/img4.png", alt: "Muñecos gigantes bailando entre los invitados en Acrofest Salón", width: 1539, height: 1022 },
  { src: "/gallery/img5.png", alt: "Beso de los novios entre confeti dorado en la pista de baile", width: 1092, height: 1440 },
  { src: "/gallery/img6.png", alt: "Cortejo nupcial posando en la pista de baile de Acrofest Salón", width: 943, height: 1668 },
  { src: "/gallery/img7.png", alt: "Montaje de bienvenida y barra de servicio en Acrofest Salón", width: 1667, height: 943 },
];

export type VideoItem = {
  src: string;
  poster: string;
  title: string;
};

export const VIDEOS: VideoItem[] = [
  {
    src: "/videos/vertical/3.mp4",
    poster: "/videos/posters/3.jpg",
    title: "La pista no para",
  },
  {
    src: "/videos/vertical/5.mp4",
    poster: "/videos/posters/5.jpg",
    title: "Ambiente de fiesta",
  },
  {
    src: "/videos/vertical/6.mp4",
    poster: "/videos/posters/6.jpg",
    title: "Noche de baile",
  },
  {
    src: "/videos/vertical/7.mp4",
    poster: "/videos/posters/7.jpg",
    title: "Show de robot bailarín",
  },
];

export type Review = {
  name: string;
  rating: number;
  comment: string;
  date: string;
  /** "N reseñas · M fotos", como aparece en Google Maps */
  meta?: string;
  localGuide?: boolean;
};

export const REVIEWS: Review[] = [
  {
    name: "Amara Garcia Muñoz",
    rating: 5,
    meta: "1 reseña",
    date: "hace 3 años",
    comment:
      "Estoy completamente satisfecha del evento que realizamos ahí, todo estuvo con una gran organización y el personal muy atento. Lo recomiendo ampliamente.",
  },
  {
    name: "Celeste Rojas",
    rating: 5,
    meta: "203 reseñas · 141 fotos",
    localGuide: true,
    date: "hace 9 años",
    comment:
      "El salón es bastante bonito y amplio. El personal también es amable y todo está bastante limpio.",
  },
  {
    name: "Mayra Ramírez",
    rating: 5,
    meta: "2 reseñas · 8 fotos",
    date: "hace 3 meses",
    comment:
      "Celebramos nuestra boda el 14 de marzo en este increíble lugar. El salón es precioso y estamos muy agradecidos por la flexibilidad y el apoyo que nos dieron para llevar a cabo nuestro evento tal como lo soñamos. Totalmente recomendado.",
  },
  {
    name: "Oscar Arias",
    rating: 5,
    meta: "3 reseñas",
    date: "hace 4 meses",
    comment:
      "Quiero compartir mi experiencia en el salón Acrofest. La verdad quedé muy satisfecho con todo el servicio. Desde la atención hasta la organización del evento, todo estuvo muy bien cuidado y el ambiente fue excelente. El lugar es bonito, cómodo y perfecto para celebrar momentos importantes. Sin duda fue una muy buena experiencia y recomiendo Acrofest al 100% para cualquier tipo de evento. 🎉",
  },
  {
    name: "Tei Recidencias",
    rating: 5,
    meta: "1 reseña",
    date: "hace 2 meses",
    comment:
      "5/5 ⭐ Excelente experiencia. El servicio estuvo impecable de principio a fin. Atentos, rápidos y siempre con una sonrisa; están pendientes de cada detalle sin que tengas que pedirlo. El grupo Olé estuvo muy bien, con gran energía. Pero lo del DJ fue excelente: leyó la pista perfecto y mantuvo el ambiente arriba toda la noche. Para repetir sin dudarlo. Gracias al señor David.",
  },
  {
    name: "Denisse Lobato",
    rating: 5,
    meta: "8 reseñas · 8 fotos",
    date: "hace 3 meses",
    comment:
      "Gracias por todo, mi boda estuvo fenomenal y su atención y servicio es definitivamente un 10/10.",
  },
  {
    name: "Alejandra Perez Beltran",
    rating: 5,
    meta: "42 reseñas · 47 fotos",
    localGuide: true,
    date: "hace 4 meses",
    comment:
      "Hermoso el salón, la verdad es un salón bastante bonito, bien distribuido, muy amplio y lo adornan muy bonito, a mi me encantó.",
  },
  {
    name: "Claudia Guadalupe Gálvez Ángel",
    rating: 5,
    meta: "5 reseñas · 2 fotos",
    date: "hace 7 meses",
    comment:
      "Decidí celebrar la fiesta de fin de año de la empresa donde trabajo, todo muy bien, la comida estaba rica, la atención fue buena, los meseros y el staff dedicados y amables, casi no me preocupé de nada, ellos resuelven todo, si lo recomiendo mucho ✨👌🏻",
  },
  {
    name: "La Tori",
    rating: 5,
    meta: "5 reseñas",
    date: "hace 4 meses",
    comment:
      "Quiero expresar mi total satisfacción con Salón Acrofest por haber sido el lugar donde celebramos los XV años de mi hija. Desde el primer momento el trato fue profesional y atento. El día del evento todo salió excelente: instalaciones muy bonitas, amplias y bien cuidadas, organización impecable y comida deliciosa. Recomiendo ampliamente Salón Acrofest para cualquier evento importante.",
  },
  {
    name: "Dorita Arriaga",
    rating: 5,
    meta: "1 reseña · 3 fotos",
    date: "hace un año",
    comment:
      "Excelente lugar, el personal muy atento, el administrador muy amable; mi nena quedó encantada con su fiesta, mis invitados se fueron muy satisfechos y nosotros los papis estamos sumamente agradecidos. Lo recomiendo al 1000%, gracias sr. David.",
  },
  {
    name: "Yoyo Lecuaz",
    rating: 5,
    meta: "87 reseñas · 5 fotos",
    localGuide: true,
    date: "hace 4 años",
    comment:
      "Hermoso salón social para todo tipo de eventos sociales con estacionamiento y muy amables, muy recomendable.",
  },
  {
    name: "Gustavo Rivera",
    rating: 5,
    meta: "237 reseñas · 2803 fotos",
    localGuide: true,
    date: "hace 7 años",
    comment:
      "Un salón muy bien cuidado. Todo muy limpio, muy detallado, excelente opción.",
  },
  {
    name: "Movimiento Econorganico",
    rating: 5,
    meta: "111 reseñas · 31 fotos",
    localGuide: true,
    date: "hace 3 años",
    comment:
      "Excelente lugar para una fiesta en privado, súper organizado y muy fresco.",
  },
  {
    name: "Isis Tirado",
    rating: 5,
    meta: "58 reseñas · 13 fotos",
    localGuide: true,
    date: "hace 8 años",
    comment:
      "Si requieres un sitio grande para realizar tu evento, no dudes en utilizar este salón, cuenta con estacionamiento y vigilancia, los alimentos y el servicio es bueno.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    question: "¿Cuántos invitados caben en Acrofest Salón?",
    answer:
      "Nuestro salón tiene capacidad para eventos desde 100 hasta 550 invitados, ideal para bodas, XV años y eventos corporativos de cualquier tamaño.",
  },
  {
    question: "¿Qué espacios incluye el salón?",
    answer:
      "Incluye un salón amplio, pista de baile, cocina equipada para el servicio de catering y estacionamiento amplio para tus invitados.",
  },
  {
    question: "¿Qué servicios adicionales ofrecen?",
    answer:
      "Ofrecemos banquete, música, decoración, valet parking y wedding planner, para que puedas coordinar todo tu evento en un solo lugar.",
  },
  {
    question: "¿Qué tipo de eventos organizan?",
    answer:
      "Bodas, XV años, eventos corporativos y celebraciones especiales de todo tipo, adaptando el salón a la temática y necesidades de cada evento.",
  },
  {
    question: "¿Dónde está ubicado Acrofest Salón?",
    answer:
      "Estamos en San Pedro Cholula, Puebla, con fácil acceso desde la ciudad y estacionamiento amplio para todos tus invitados.",
  },
  {
    question: "¿Con cuánta anticipación debo reservar mi fecha?",
    answer:
      "Las fechas se apartan por orden de solicitud, así que te recomendamos contactarnos lo antes posible para asegurar la tuya.",
  },
  {
    question: "¿Cómo cotizo mi evento?",
    answer:
      "Escríbenos por WhatsApp contándonos la fecha y el tipo de evento que tienes en mente; te respondemos rápido con toda la información.",
  },
];
