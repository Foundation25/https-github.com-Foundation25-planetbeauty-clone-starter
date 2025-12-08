export interface Service {
  id: number
  name: string
  category: 'Hair' | 'Nails' | 'Facial' | 'Massage' | 'Makeup' | 'Waxing'
  duration: number // in minutes
  price: number
  description: string
  image: string
  popular?: boolean
}

export interface Stylist {
  id: number
  name: string
  title: string
  specialties: string[]
  image: string
  bio: string
  experience: number // years
  rating?: number
}

export const services: Service[] = [
  {
    id: 1,
    name: 'Signature Haircut & Style',
    category: 'Hair',
    duration: 60,
    price: 65.00,
    description: 'Professional haircut with wash, style, and personalized consultation',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=400&fit=crop',
    popular: true
  },
  {
    id: 2,
    name: 'Balayage Highlights',
    category: 'Hair',
    duration: 180,
    price: 195.00,
    description: 'Hand-painted highlights for a natural, sun-kissed look',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop',
    popular: true
  },
  {
    id: 3,
    name: 'Luxury Facial Treatment',
    category: 'Facial',
    duration: 75,
    price: 120.00,
    description: 'Deep cleansing facial with extractions, massage, and customized mask',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=400&fit=crop',
    popular: true
  },
  {
    id: 4,
    name: 'Gel Manicure',
    category: 'Nails',
    duration: 45,
    price: 45.00,
    description: 'Long-lasting gel polish manicure with nail shaping and cuticle care',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop'
  },
  {
    id: 5,
    name: 'Spa Pedicure',
    category: 'Nails',
    duration: 60,
    price: 55.00,
    description: 'Luxurious pedicure with exfoliation, massage, and polish',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=400&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Professional Makeup Application',
    category: 'Makeup',
    duration: 60,
    price: 85.00,
    description: 'Full face makeup for special occasions with professional products',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop'
  },
  {
    id: 7,
    name: 'Deep Tissue Massage',
    category: 'Massage',
    duration: 60,
    price: 95.00,
    description: 'Therapeutic massage targeting muscle tension and stress relief',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=400&fit=crop'
  },
  {
    id: 8,
    name: 'Brazilian Blowout',
    category: 'Hair',
    duration: 120,
    price: 250.00,
    description: 'Keratin smoothing treatment for frizz-free, shiny hair',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop'
  },
  {
    id: 9,
    name: 'Eyebrow Shaping & Tint',
    category: 'Waxing',
    duration: 30,
    price: 35.00,
    description: 'Professional eyebrow shaping with optional tinting service',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=400&fit=crop'
  },
  {
    id: 10,
    name: 'Bridal Makeup & Hair Package',
    category: 'Makeup',
    duration: 180,
    price: 350.00,
    description: 'Complete bridal beauty package with trial session included',
    image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&h=400&fit=crop',
    popular: true
  }
]

export const stylists: Stylist[] = [
  {
    id: 1,
    name: 'Sarah Martinez',
    title: 'Master Stylist',
    specialties: ['Color Specialist', 'Balayage', 'Cutting'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    bio: 'With over 12 years of experience, Sarah specializes in creating beautiful, dimensional color and modern cuts.',
    experience: 12,
    rating: 5
  },
  {
    id: 2,
    name: 'Emily Chen',
    title: 'Senior Esthetician',
    specialties: ['Facials', 'Skincare', 'Anti-Aging'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    bio: 'Emily is passionate about helping clients achieve healthy, glowing skin through customized treatments.',
    experience: 8,
    rating: 5
  },
  {
    id: 3,
    name: 'Jessica Torres',
    title: 'Nail Artist',
    specialties: ['Nail Art', 'Gel Extensions', 'Spa Treatments'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Jessica creates stunning nail designs and provides relaxing spa experiences for hands and feet.',
    experience: 6,
    rating: 5
  },
  {
    id: 4,
    name: 'Michael Johnson',
    title: 'Barber & Stylist',
    specialties: ['Men\'s Cuts', 'Beard Grooming', 'Fades'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Michael brings precision and style to every haircut, specializing in modern men\'s grooming.',
    experience: 10,
    rating: 5
  }
]
