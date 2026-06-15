import { Property } from './types';

export const COASTAL_CITIES = [
  {
    name: 'San Francisco',
    region: 'Northern Coast',
    latitude: 37.7749,
    longitude: -122.4194,
    mapX: 28, // coordinate percentage on SVG map
    mapY: 38,
    desc: 'Golden Gate vistas, historic Victorians, and cool sea breezes.'
  },
  {
    name: 'Carmel-by-the-Sea',
    region: 'Central Coast',
    latitude: 36.5552,
    longitude: -121.9233,
    mapX: 33,
    mapY: 48,
    desc: 'Fairytale cottages, towering cypress tree skylines, and artist communities.'
  },
  {
    name: 'Santa Barbara',
    region: 'Central Coast',
    latitude: 34.4208,
    longitude: -119.6982,
    mapX: 47,
    mapY: 69,
    desc: 'The American Riviera. Red-tile clay roofs and south-facing sandy beaches.'
  },
  {
    name: 'Malibu',
    region: 'Southern Coast',
    latitude: 34.0259,
    longitude: -118.7798,
    mapX: 52,
    mapY: 75,
    desc: 'Exclusive surf-rich beachfronts, coastal canyons, and architectural masterpieces.'
  },
  {
    name: 'Santa Monica',
    region: 'Southern Coast',
    latitude: 34.0194,
    longitude: -118.4912,
    mapX: 55,
    mapY: 76,
    desc: 'Sun-drenched piers, bike paths, oceanfront bluffs, and lively urban beach living.'
  },
  {
    name: 'San Diego',
    region: 'Southern Coast',
    latitude: 32.7157,
    longitude: -117.1611,
    mapX: 68,
    mapY: 89,
    desc: 'La Jolla caves, endless boarding swells, and perfect warm, sunny climates.'
  }
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Malibu Glass House',
    description: 'Perched directly above the Pacific Ocean on Carbon Beach, this architectural triumph blends high-performance structural glass with custom white wash timbers. Wake up to direct visual sights of migrating pods of whales, feel the refreshing morning sea spray on your wrap-around cedar deck, or step down your private ladder onto the warm sand. Outfitted with custom Gaggenau appliances, automated smart shades, and continuous sliding glass planes, this house offers raw oceanfront luxury directly integrated with the elements.',
    city: 'Malibu',
    neighborhood: 'Carbon Beach',
    price: 8500,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1850,
    address: '22410 Pacific Coast Highway, Malibu, CA 90265',
    coordinates: { x: 52, y: 75 },
    latitude: 34.0259,
    longitude: -118.7798,
    isAvailable: true,
    availableFrom: '2026-06-15',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', // Beachfront exterior
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', // Living room ocean view
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80', // Ocean view bedroom
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80'  // High-end kitchen
    ],
    amenities: ['Ocean View', 'Direct Beach Access', 'Private Balcony', 'Steam Room', 'EV Charging', 'Furnished'],
    landlord: {
      id: 'landlord-evelyn',
      name: 'Evelyn Sterling',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Luxury Property Manager',
      bio: 'Evelyn coordinates premier real-estate along the Carbon and Broad Beach shorelines. Dedicated to high-privacy, organic coastal living, and flawless architectural service.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 10 minutes'
    },
    tourRooms: [
      {
        id: 'room-living',
        name: 'Oceanfront Great Room',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
        description: 'Features dramatic floor-to-ceiling retractable structural glass displaying beautiful panorama coast vistas.',
        hotspots: [
          { id: 'h1', label: 'Walk Out onto Deck', targetRoomId: 'room-deck', x: 50, y: 55 },
          { id: 'h2', label: 'Explore Chef\'s Kitchen', targetRoomId: 'room-kitchen', x: 15, y: 65 }
        ]
      },
      {
        id: 'room-deck',
        name: 'Private Cantilevered Deck',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
        description: 'Suspended directly above the shoreline with custom teak chaises and deep saltwater plunge bath.',
        hotspots: [
          { id: 'h3', label: 'Return Inside to Living Room', targetRoomId: 'room-living', x: 80, y: 70 },
          { id: 'h4', label: 'Head to Master Suite', targetRoomId: 'room-bedroom', x: 30, y: 45 }
        ]
      },
      {
        id: 'room-bedroom',
        name: 'Master Sanctuary',
        image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=80',
        description: 'An elegant suite tailored with pure organic linen, absolute silence acoustic treatments, and a personal fireplace facing the ocean waves.',
        hotspots: [
          { id: 'h5', label: 'Back to Living Room', targetRoomId: 'room-living', x: 85, y: 65 }
        ]
      },
      {
        id: 'room-kitchen',
        name: 'Minimalist Gaggenau Kitchen',
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80',
        description: 'Professionally integrated with premium German engineering, sand-hued limestone prep zones, and a concealed walk-in larder.',
        hotspots: [
          { id: 'h6', label: 'Back to Great Room', targetRoomId: 'room-living', x: 85, y: 60 }
        ]
      }
    ]
  },
  {
    id: 'prop-2',
    title: 'Spanish Revival Seaside Villa',
    description: 'Located in the historic, quiet enclave of East Beach, this Spanish Colonial Revival estate represents the timeless elegance of Santa Barbara. Authentic hand-pressed terracotta tiling runs seamlessly from interior courtyards onto custom ocean-view balconies. Highlighted by massive original timber beams, hand-carved stone hearths, and original ironwork, this villa is surrounded by fragrant gardens of blooming jasmine, high palms, and private citrus groves.',
    city: 'Santa Barbara',
    neighborhood: 'East Beach',
    price: 6400,
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2400,
    address: '1420 Shoreline Drive, Santa Barbara, CA 93108',
    coordinates: { x: 47, y: 69 },
    latitude: 34.4208,
    longitude: -119.6982,
    isAvailable: true,
    availableFrom: '2026-07-01',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', // Spanish exterior
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', // Beautiful white dining/living
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80', // Spanish bedroom
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80'  // Tiled courtyard
    ],
    amenities: ['Ocean View', 'Private Yard', 'Direct Beach Access', 'Furnished', 'Pool', 'Pet Friendly'],
    landlord: {
      id: 'landlord-kai',
      name: 'Captain Kai',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Sailing Enthusiast & Local Owner',
      bio: 'Captain Kai has sailed the Channel Islands for three decades. He curates distinct Montecito and Santa Barbara heritage listings with an eye for deep history and coastal authenticity.',
      rating: 4.8,
      responseRate: '95%',
      responseTime: 'Within 1 hour'
    },
    tourRooms: [
      {
        id: 'room-courtyard',
        name: 'Citrus Courtyard',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
        description: 'Centered by a custom tier tile water fountain and surrounded by lemon and jasmine blossoms.',
        hotspots: [
          { id: 'h7', label: 'Enter Main Salon', targetRoomId: 'room-salon', x: 50, y: 55 }
        ]
      },
      {
        id: 'room-salon',
        name: 'The Main Salon',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        description: 'Double-height white plaster walls featuring hand-planed ceiling logs and a gorgeous limestone archway.',
        hotspots: [
          { id: 'h8', label: 'Walk to Sun Sanctuary Bedroom', targetRoomId: 'room-sb-bed', x: 25, y: 65 },
          { id: 'h9', label: 'Return to Courtyard', targetRoomId: 'room-courtyard', x: 80, y: 70 }
        ]
      },
      {
        id: 'room-sb-bed',
        name: 'Seaside Canopy Room',
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
        description: 'Draped in bespoke white linens, featuring high French doors opening directly to the morning Pacific surf.',
        hotspots: [
          { id: 'h10', label: 'Walk to Main Salon', targetRoomId: 'room-salon', x: 10, y: 60 }
        ]
      }
    ]
  },
  {
    id: 'prop-3',
    title: 'The La Jolla Cove Penthouse',
    description: 'Perched in the heart of San Diego\'s most famous coastal cliffline, this expansive penthouse occupies the entire top floor of a boutique mid-century high-rise. Offering a full 270-degree view of La Jolla Cove\'s marine sanctuary, this home lets you sleep to the resonant songs of wild sea lions and wake to emerald-clear kelp forests reflecting directly into your dining room. A fully organic travertine palette keeps the focus entirely on the crashing coastal swells below.',
    city: 'San Diego',
    neighborhood: 'La Jolla Cove',
    price: 7200,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1950,
    address: '810 Coast Blvd, La Jolla, CA 92037',
    coordinates: { x: 68, y: 89 },
    latitude: 32.7157,
    longitude: -117.1611,
    isAvailable: true,
    availableFrom: '2026-06-20',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', // High rise penthouse interior
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80', // Marble bath with sea views
      'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80', // Living room evening
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'  // Ocean view from terrace
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pool', 'Fitness Center', 'Pet Friendly'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-lj-living',
        name: 'The Travertine Lounge',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
        description: 'Stunning travertine architecture framing absolute direct aerial viewports into the Cove below.',
        hotspots: [
          { id: 'h11', label: 'Inspect Spa Bath', targetRoomId: 'room-lj-bath', x: 75, y: 65 }
        ]
      },
      {
        id: 'room-lj-bath',
        name: 'Sandalwood Spa Bath',
        image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
        description: 'Complete with a deep stone soaking bath overlooking the marine cliffs, heated floors, and a rainfall wash shower.',
        hotspots: [
          { id: 'h12', label: 'Return to the Travertine Lounge', targetRoomId: 'room-lj-living', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-4',
    title: 'The Marina Bay-View Victorian',
    description: 'Perfectly positioned on the highly desired Marina Boulevard with frontal views of the Golden Gate Bridge, Alcatraz, and the yacht harbor. This modern restoration preserved the historical Corinthian columns, ornamental bay windows, and elaborate moldings of the 1902 facade while introducing a soaring, custom skylighted glass core. Perfect for viewing San Francisco\'s moody morning fog arrays with a warm cup of coffee.',
    city: 'San Francisco',
    neighborhood: 'Marina District',
    price: 9200,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2800,
    address: '1840 Marina Blvd, San Francisco, CA 94123',
    coordinates: { x: 28, y: 38 },
    latitude: 37.7749,
    longitude: -122.4194,
    isAvailable: false,
    availableFrom: '2026-09-01',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80', // SF Exterior / Bay view concept
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', // Victorian modern living room
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80', // Elegant Bedroom
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'  // Dining room bay view
    ],
    amenities: ['Ocean View', 'Private Yard', 'Direct Beach Access', 'EV Charging', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-vance',
      name: 'Elena Vance',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'San Francisco Estates Lead',
      bio: 'Elena curates top-tier properties across Pacific Heights, Russian Hill, and the Marina. She designs seamless experiences pairing historic Northern California preservation with smart homes.',
      rating: 4.95,
      responseRate: '100%',
      responseTime: 'Within 15 minutes'
    },
    tourRooms: [
      {
        id: 'room-sf-entry',
        name: 'The Historic Bay-Sash Salon',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
        description: 'A light-drenched parlor featuring restored 1902 hardwood trims alongside contemporary museum plaster.',
        hotspots: [
          { id: 'h13', label: 'Go to Bay Observatory Master Suite', targetRoomId: 'room-sf-bed', x: 60, y: 50 }
        ]
      },
      {
        id: 'room-sf-bed',
        name: 'Master Bay Observatory',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80',
        description: 'Wake to direct views of sailing vessels passing the Golden Gate. High, draped crown ceilings.',
        hotspots: [
          { id: 'h14', label: 'Return to Bay-Sash Salon', targetRoomId: 'room-sf-entry', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-5',
    title: 'Carmel Cypress Mist Cottage',
    description: 'Embodying the enchanted coastal forests of Carmel-by-the-Sea, this authentic redwood cottage is situated high on a bluff surrounded by fragrant Monterey Pine and ancient, ocean-sculpted cypress trees. Designed with thick, native stone hearths, copper bay-windows, and skylights that capture the heavy ocean mist, this secluded sanctuary sits only three blocks from the pristine white sand of Carmel Beach.',
    city: 'Carmel-by-the-Sea',
    neighborhood: 'Golden Rectangle',
    price: 4900,
    bedrooms: 2,
    bathrooms: 1.5,
    sqft: 1450,
    address: 'Camino Real 4 SW of Ocean Ave, Carmel-by-the-Sea, CA 93921',
    coordinates: { x: 33, y: 48 },
    latitude: 36.5552,
    longitude: -121.9233,
    isAvailable: true,
    availableFrom: '2026-08-01',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=1200&q=80', // Coastal bridge / forest view vibe
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80', // Cozy Cottage living room
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80', // Cottage kitchen
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'  // Cozy cabin bedroom
    ],
    amenities: ['Private Yard', 'Direct Beach Access', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-clara',
      name: 'Clara Sterling',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Carmel Resident Host',
      bio: 'Clara preserves historic properties in Carmel. She aims to help creative professionals find deep peace amongst the pines and salt air.',
      rating: 4.88,
      responseRate: '98%',
      responseTime: 'Within 30 minutes'
    },
    tourRooms: [
      {
        id: 'room-carmel-living',
        name: 'The Pine Hearth',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
        description: 'Centered by a towering native river-stone fireplace and lined with hand-planed redwood shiplap.',
        hotspots: [
          { id: 'h15', label: 'See Redwood Bednest', targetRoomId: 'room-carmel-bed', x: 75, y: 55 }
        ]
      },
      {
        id: 'room-carmel-bed',
        name: 'The Redwood Bednest',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
        description: 'A deeply serene sanctuary paneled in warm aromatic cedar, offering tree-canopy sights of Carmel shorelines.',
        hotspots: [
          { id: 'h16', label: 'Return to Pine Hearth', targetRoomId: 'room-carmel-living', x: 15, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-6',
    title: 'Santa Monica Bluff Penthouse',
    description: 'Immaculately constructed atop Ocean Avenue, this ultra-modern penthouse offers dramatic sights of the classic Santa Monica Ferris wheel, shifting coastal tides, and endless palms. Designed with high-performance sound-deadening glass boundaries, a personal sky-terrace, and concrete minimalist floor planes, this unit is only feet from Palisades Park and the beach trails.',
    city: 'Santa Monica',
    neighborhood: 'Downtown North',
    price: 5900,
    bedrooms: 1,
    bathrooms: 1.5,
    sqft: 1200,
    address: '420 Ocean Avenue, Santa Monica, CA 90401',
    coordinates: { x: 55, y: 76 },
    latitude: 34.0194,
    longitude: -118.4912,
    isAvailable: true,
    availableFrom: '2026-06-15',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80', // Beach view apartment
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80', // Modern kitchen
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', // Minimalist living space
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'  // High rise terrace view
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pool', 'Fitness Center'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-sm-living',
        name: 'The Horizon Salon',
        image: 'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1600&q=80',
        description: 'Minimal concrete architectural planes with floor-to-ceiling glass looking straight out onto the Santa Monica coastline.',
        hotspots: [
          { id: 'h17', label: 'Step Out to Sky Terrace', targetRoomId: 'room-sm-terrace', x: 50, y: 55 }
        ]
      },
      {
        id: 'room-sm-terrace',
        name: 'Bluff-View Sky Terrace',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
        description: 'Enjoy panoramic outdoor perspectives stretching from Malibu cliffside to the South Ray shoreline.',
        hotspots: [
          { id: 'h18', label: 'Step Back Inside Lounge', targetRoomId: 'room-sm-living', x: 80, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-7',
    title: 'The Malibu Cove Cliffhouse',
    description: 'Suspended in infinite stillness along Malibu Road, this premium cliffside retreat commands views of the swirling coastal shelf. Built from structural post-tension concrete and rich marine-grade hardware, it features dual deep balconies, a private beach elevator, and double-height custom panoramic panes. Wake up to majestic soundscapes of sea spray crashing directly against our reinforced seawall below.',
    city: 'Malibu',
    neighborhood: 'Malibu Road',
    price: 9800,
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 3200,
    address: '24320 Malibu Road, Malibu, CA 90265',
    coordinates: { x: 52, y: 75 },
    latitude: 34.0259,
    longitude: -118.7798,
    isAvailable: true,
    availableFrom: '2026-06-25',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', // Luxury cliff exterior
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80', // Living space
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'  // Bedroom view
    ],
    amenities: ['Ocean View', 'Direct Beach Access', 'Private Balcony', 'EV Charging', 'Pool', 'Pet Friendly'],
    landlord: {
      id: 'landlord-evelyn',
      name: 'Evelyn Sterling',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Luxury Property Manager',
      bio: 'Evelyn coordinates premier real-estate along the Carbon and Broad Beach shorelines. Dedicated to high-privacy, organic coastal living, and flawless architectural service.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 10 minutes'
    },
    tourRooms: [
      {
        id: 'room-cliff-great',
        name: '悬 Cliffside Lounge',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80',
        description: 'Commanding views of Malibu Road coastline with automated window controls.',
        hotspots: [
          { id: 'h19', label: 'Step Into Cliff Master', targetRoomId: 'room-cliff-master', x: 45, y: 55 }
        ]
      },
      {
        id: 'room-cliff-master',
        name: 'The Horizon Sanctuary Bed',
        image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
        description: 'Wake up above the tide pool. Complete with direct wrap-around cedar balconies.',
        hotspots: [
          { id: 'h20', label: 'Return to Cliffside Lounge', targetRoomId: 'room-cliff-great', x: 15, y: 65 }
        ]
      }
    ]
  },
  {
    id: 'prop-8',
    title: 'Malibu Colony Beachside Loft',
    description: 'Tucked inside the hyper-exclusive guarded gates of Malibu Colony, this ultra-chic architectural duplex loft is optimized for creative privacy. Features an expansive open floor plan concept, custom bleached French Oak planking, high whitewashed joists, and massive copper skylights. Directly steps to the sand, offering an intimate seaside patio with complete wind protections and a private beach cabana.',
    city: 'Malibu',
    neighborhood: 'Malibu Colony',
    price: 7400,
    bedrooms: 1,
    bathrooms: 1.5,
    sqft: 1400,
    address: '104 Malibu Colony Road, Malibu, CA 90265',
    coordinates: { x: 52, y: 75 },
    latitude: 34.0259,
    longitude: -118.7798,
    isAvailable: true,
    availableFrom: '2026-06-18',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80', // Beach loft modern interior
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'  // Custom galley kitchen
    ],
    amenities: ['Ocean View', 'Direct Beach Access', 'EV Charging', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-evelyn',
      name: 'Evelyn Sterling',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Luxury Property Manager',
      bio: 'Evelyn coordinates premier real-estate along the Carbon and Broad Beach shorelines. Dedicated to high-privacy, organic coastal living, and flawless architectural service.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 10 minutes'
    },
    tourRooms: [
      {
        id: 'room-colony-main',
        name: 'The Sand Grains Loft',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80',
        description: 'Featuring bespoke warm minimalist timber furniture and a large ocean-facing bay sash window.',
        hotspots: [
          { id: 'h21', label: 'Go to Loft Prep Kitchen', targetRoomId: 'room-colony-kitchen', x: 80, y: 65 }
        ]
      },
      {
        id: 'room-colony-kitchen',
        name: 'Loft Prep Kitchen',
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
        description: 'Integrated with custom wood millwork, soapstone counters, and high performance appliances.',
        hotspots: [
          { id: 'h22', label: 'Back to Sand Grains Room', targetRoomId: 'room-colony-main', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-9',
    title: 'Montecito Palm Oasis Estate',
    description: 'Immersed within Montecito\'s prestigious private green belts, this classic estate has been meticulously updated to honor authentic Spanish Colonial heritage while integrating absolute class. Framed by soaring fan palms, native oak orchards, and stone walking channels, the residence boasts five sets of arched French doors that lead directly into a private cobalt-tiled saltwater lap pool and lounge area.',
    city: 'Santa Barbara',
    neighborhood: 'Montecito',
    price: 9500,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4100,
    address: '890 Hot Springs Road, Montecito, CA 93108',
    coordinates: { x: 47, y: 69 },
    latitude: 34.4208,
    longitude: -119.6982,
    isAvailable: true,
    availableFrom: '2026-07-15',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80', // Spanish estate front
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', // Grand salon
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80'  // Poolside guest quarters
    ],
    amenities: ['Private Yard', 'Pool', 'Steam Room', 'EV Charging', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-kai',
      name: 'Captain Kai',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Sailing Enthusiast & Local Owner',
      bio: 'Captain Kai has sailed the Channel Islands for three decades. He curates distinct Montecito and Santa Barbara heritage listings with an eye for deep history and coastal authenticity.',
      rating: 4.8,
      responseRate: '95%',
      responseTime: 'Within 1 hour'
    },
    tourRooms: [
      {
        id: 'room-montecito-main',
        name: 'The Archways Grand Parlor',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
        description: 'Authentic beamed ceiling logs paired with historic hand-plastered walls and stone accents.',
        hotspots: [
          { id: 'h23', label: 'Exit to Poolside Loggia', targetRoomId: 'room-montecito-pool', x: 50, y: 60 }
        ]
      },
      {
        id: 'room-montecito-pool',
        name: 'Poolside Loggia',
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80',
        description: 'Enjoy a deep tiled fireplace overlooking the palm orchards and private pool.',
        hotspots: [
          { id: 'h24', label: 'Return Inside to Parlor', targetRoomId: 'room-montecito-main', x: 15, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-10',
    title: 'Mesa Coastal Bungalow',
    description: 'Overlooking Monterey Reserve along Santa Barbara\'s beautiful Mesa bluffs, this cozy contemporary wood bungalow is optimized for simple ocean living. Highlighted by massive sun windows, active copper fireplaces, and white oak floors. Step out onto your private cedar deck to enjoy panoramic ocean vistas or watch local surfers ride the coastal breaks at sunset.',
    city: 'Santa Barbara',
    neighborhood: 'The Mesa',
    price: 4200,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1100,
    address: '1820 Cliff Drive, Santa Barbara, CA 93109',
    coordinates: { x: 47, y: 69 },
    latitude: 34.4208,
    longitude: -119.6982,
    isAvailable: true,
    availableFrom: '2026-06-30',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1200&q=80', // Cottage exterior
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'  // Cozy living space
    ],
    amenities: ['Ocean View', 'Private Yard', 'Direct Beach Access', 'Pet Friendly'],
    landlord: {
      id: 'landlord-kai',
      name: 'Captain Kai',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Sailing Enthusiast & Local Owner',
      bio: 'Captain Kai has sailed the Channel Islands for three decades. He curates distinct Montecito and Santa Barbara heritage listings with an eye for deep history and coastal authenticity.',
      rating: 4.8,
      responseRate: '95%',
      responseTime: 'Within 1 hour'
    },
    tourRooms: [
      {
        id: 'room-mesa-front',
        name: 'The Sun Deck Parlour',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
        description: 'Flooded with beautiful Southern California morning sunshine, looking straight towards Mesa reefs.',
        hotspots: [
          { id: 'h25', label: 'Walk to Bluff Garden Trail', targetRoomId: 'room-mesa-garden', x: 50, y: 65 }
        ]
      },
      {
        id: 'room-mesa-garden',
        name: 'Bluff Garden Trail',
        image: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1600&q=80',
        description: 'Stroll our personal sandy pathway lined with blooming sage, leadings directly down to Mesa Cove.',
        hotspots: [
          { id: 'h26', label: 'Return to Bungalow Parlour', targetRoomId: 'room-mesa-front', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-11',
    title: 'Pacific Beach Surf Loft',
    description: 'Perfect for surf enthusiasts, this highly optimized modern loft is steps from the iconic Crystal Pier boardwalk in Pacific Beach. Designed with double-height vaulted spaces, polished light concrete floors, custom cedar racks for up to 6 surfboards, and an outdoor hot-water shower zone. It features a private stargazing roof deck showcasing expansive panoramic views of coastal breaker waves.',
    city: 'San Diego',
    neighborhood: 'Pacific Beach',
    price: 4500,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1300,
    address: '4120 Ocean Boulevard, San Diego, CA 92109',
    coordinates: { x: 68, y: 89 },
    latitude: 32.7157,
    longitude: -117.1611,
    isAvailable: true,
    availableFrom: '2026-06-14',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80', // Modern loft living
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80'  // Slate prep kitchen
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-pb-loft',
        name: 'The Board Vault Loft',
        image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1600&q=80',
        description: 'Optimized double height architecture complete with real cedar board racks and leather accents.',
        hotspots: [
          { id: 'h27', label: 'See PB Prep Kitchen', targetRoomId: 'room-pb-kitchen', x: 75, y: 60 }
        ]
      },
      {
        id: 'room-pb-kitchen',
        name: 'PB Prep Kitchen',
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80',
        description: 'Includes a slate breakfast bar, retro fittings, and a personal espresso bar.',
        hotspots: [
          { id: 'h28', label: 'Back to board vault', targetRoomId: 'room-pb-loft', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-12',
    title: 'Coronado Island Bayview Villa',
    description: 'Perfectly situated along Coronado Island\'s exclusive first waterfront block, this private estate commands direct vistas of the San Diego Skyline and glowing yacht bays. Designed with timeless white concrete arches and red-clay tiling, the interior offers custom marble flooring, beautiful wooden library walls, and a state-of-the-art climate-controlled wine cellar. Includes private boat slip access and an outdoor saltwater spa baths.',
    city: 'San Diego',
    neighborhood: 'Coronado Island',
    price: 8200,
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 2900,
    address: '1110 First Street, Coronado, CA 92118',
    coordinates: { x: 68, y: 89 },
    latitude: 32.7157,
    longitude: -117.1611,
    isAvailable: true,
    availableFrom: '2026-07-10',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', // Coronado estate exterior
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', // Luxurious lounge
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'  // Master bedroom
    ],
    amenities: ['Ocean View', 'Private Yard', 'EV Charging', 'Pool', 'Fitness Center', 'Private Balcony'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-coronado-salon',
        name: 'The Skyline Harbor Salon',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        description: 'Features high bay windows displaying sunset reflections of the downtown SD skyscrapers.',
        hotspots: [
          { id: 'h29', label: 'Go to Bay Mast Bed', targetRoomId: 'room-coronado-bed', x: 60, y: 55 }
        ]
      },
      {
        id: 'room-coronado-bed',
        name: 'Bay Mast Suite Bed',
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
        description: 'Lined with pristine cream draperies and featuring a private fireplace facing the waters.',
        hotspots: [
          { id: 'h30', label: 'Return to Skyline Salon', targetRoomId: 'room-coronado-salon', x: 15, y: 65 }
        ]
      }
    ]
  },
  {
    id: 'prop-13',
    title: 'Pacific Heights Skyline Terrace',
    description: 'Offering some of the most dramatic views in Northern California, this sprawling classic flat occupies a choice upper level on Pacific Heights. Highlighted by massive ceiling moldings, original Chevron wood planking, and a private sky deck overlooking San Francisco Bay, the Golden Gate, and Alcatraz Island. Fully equipped with smart automated lighting, a marble waterfall kitchen island, and custom hydronic floor warming.',
    city: 'San Francisco',
    neighborhood: 'Pacific Heights',
    price: 8800,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1750,
    address: '2840 Broadway, San Francisco, CA 94115',
    coordinates: { x: 28, y: 38 },
    latitude: 37.7749,
    longitude: -122.4194,
    isAvailable: true,
    availableFrom: '2026-06-22',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', // High-end SF flat
      'https://images.unsplash.com/photo-150205229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80'  // City lights parlor
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-vance',
      name: 'Elena Vance',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'San Francisco Estates Lead',
      bio: 'Elena curates top-tier properties across Pacific Heights, Russian Hill, and the Marina. She designs seamless experiences pairing historic Northern California preservation with smart homes.',
      rating: 4.95,
      responseRate: '100%',
      responseTime: 'Within 15 minutes'
    },
    tourRooms: [
      {
        id: 'room-pacheights-lounge',
        name: 'The Golden Gate Salon',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
        description: 'Travertine finishes and classic glass walls displaying views of the Golden Gate and the bay.',
        hotspots: [
          { id: 'h31', label: 'Step Out to Broadway Vista', targetRoomId: 'room-pacheights-terrace', x: 50, y: 55 }
        ]
      },
      {
        id: 'room-pacheights-terrace',
        name: 'Broadway Terrace Vista',
        image: 'https://images.unsplash.com/photo-150205229762-fc1b2b812ca5?auto=format&fit=crop&w=1600&q=80',
        description: 'An open-air viewpoint designed with deep cedar chaises to enjoy SF morning fog cycles.',
        hotspots: [
          { id: 'h32', label: 'Return Inside to Salon', targetRoomId: 'room-pacheights-lounge', x: 80, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-14',
    title: 'Presidio Forest & Ocean Retreat',
    description: 'Surrounded by historic groves of eucalyptus, pine, and cypress in the Presidio National Park, this custom modern sanctuary is a nature lover\'s dream. It offers breathtaking, framed views of Baker Beach and the roaring Pacific shelf. It features cedar siding, copper hardware, skylights, and deep Japanese cedar tubs.',
    city: 'San Francisco',
    neighborhood: 'Presidio Heights',
    price: 5200,
    bedrooms: 2,
    bathrooms: 1.5,
    sqft: 1350,
    address: '420 Presidio Boulevard, San Francisco, CA 94129',
    coordinates: { x: 28, y: 38 },
    latitude: 37.7749,
    longitude: -122.4194,
    isAvailable: true,
    availableFrom: '2526-06-15',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80', // Forest retreat exterior
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'  // Open plan kitchen
    ],
    amenities: ['Ocean View', 'Private Yard', 'Direct Beach Access', 'Pet Friendly'],
    landlord: {
      id: 'landlord-vance',
      name: 'Elena Vance',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'San Francisco Estates Lead',
      bio: 'Elena curates top-tier properties across Pacific Heights, Russian Hill, and the Marina. She designs seamless experiences pairing historic Northern California preservation with smart homes.',
      rating: 4.95,
      responseRate: '100%',
      responseTime: 'Within 15 minutes'
    },
    tourRooms: [
      {
        id: 'room-presidio-living',
        name: 'The Eucalyptus Hearth',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
        description: 'Centered by a custom copper and brick fireplace with double height paneling.',
        hotspots: [
          { id: 'h33', label: 'See Forest Master Bath', targetRoomId: 'room-presidio-kitchen', x: 75, y: 60 }
        ]
      },
      {
        id: 'room-presidio-kitchen',
        name: 'Forest Master Bath',
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
        description: 'An open plan master wash area equipped with a solid granite block tub overlooking Baker Beach waves.',
        hotspots: [
          { id: 'h34', label: 'Return to Hearth Lounge', targetRoomId: 'room-presidio-living', x: 15, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-15',
    title: 'Russian Hill Bay Panorama',
    description: 'Boasting a command flight over Russian Hill, this spacious luxury flat showcases dynamic vistas of the Golden Gate, Ghirardelli Square, and Alcatraz Island. Lined with pristine whitewashed timber joists, authentic marble fireplace facings, and premium Gaggenau built-ins, this property offers unmatched city-comfort overlooking the bay.',
    city: 'San Francisco',
    neighborhood: 'Russian Hill',
    price: 9600,
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2200,
    address: '980 Lombard Street, San Francisco, CA 94109',
    coordinates: { x: 28, y: 38 },
    latitude: 37.7749,
    longitude: -122.4194,
    isAvailable: true,
    availableFrom: '2026-07-05',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', // Russian hill view
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'  // Modern master suite
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pool', 'Fitness Center'],
    landlord: {
      id: 'landlord-vance',
      name: 'Elena Vance',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'San Francisco Estates Lead',
      bio: 'Elena curates top-tier properties across Pacific Heights, Russian Hill, and the Marina. She designs seamless experiences pairing historic Northern California preservation with smart homes.',
      rating: 4.95,
      responseRate: '100%',
      responseTime: 'Within 15 minutes'
    },
    tourRooms: [
      {
        id: 'room-rh-parlor',
        name: 'The Gilded Bay Salon',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        description: 'Features double heights windows displaying Alcatraz ferries passing the Golden Gate.',
        hotspots: [
          { id: 'h35', label: 'See Gilded Suite Bed', targetRoomId: 'room-rh-bed', x: 50, y: 55 }
        ]
      },
      {
        id: 'room-rh-bed',
        name: 'Gilded Suite Bed',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80',
        description: 'Optimized with museum-grade light adjustments, linen screens, and an authentic brick chimney.',
        hotspots: [
          { id: 'h36', label: 'Return to Gilded Salon', targetRoomId: 'room-rh-parlor', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-16',
    title: 'Carmel Point Stonehaven',
    description: 'Positioned on the prestigious bluffs of Carmel Point, this magnificent estate is crafted entirely of native granite cobblestones and rough sawed redwood timber. It features soaring coastal views of Point Lobos Reserve, vaulted double height cathedral beams, and three distinct copper chimney hearths. Includes direct walk pathways to River Beach.',
    city: 'Carmel-by-the-Sea',
    neighborhood: 'Carmel Point',
    price: 5800,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1600,
    address: '2640 Scenic Road, Carmel-by-the-Sea, CA 93923',
    coordinates: { x: 33, y: 48 },
    latitude: 36.5552,
    longitude: -121.9233,
    isAvailable: true,
    availableFrom: '2026-06-25',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80', // Cobblestone castle style
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'  // Cozy fireplace nook
    ],
    amenities: ['Ocean View', 'Private Yard', 'Direct Beach Access', 'Furnished', 'Pet Friendly'],
    landlord: {
      id: 'landlord-clara',
      name: 'Clara Sterling',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Carmel Resident Host',
      bio: 'Clara preserves historic properties in Carmel. She aims to help creative professionals find deep peace amongst the pines and salt air.',
      rating: 4.88,
      responseRate: '98%',
      responseTime: 'Within 30 minutes'
    },
    tourRooms: [
      {
        id: 'room-point-nook',
        name: 'The Granite Hearth Nook',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
        description: 'Complete with dry-stacked granite blocks, iron finishes, and direct views of Scenic Road oceanfronts.',
        hotspots: [
          { id: 'h37', label: 'See Cobble Sea Yard', targetRoomId: 'room-point-yard', x: 50, y: 60 }
        ]
      },
      {
        id: 'room-point-yard',
        name: 'Cobble Sea Yard',
        image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1600&q=80',
        description: 'An organic garden designed with native ice plants, stone walkways, and private bench overlooks facing the Pacific.',
        hotspots: [
          { id: 'h38', label: 'Go to Granite Nook', targetRoomId: 'room-point-nook', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-17',
    title: 'Highlands Redwood Lookout',
    description: 'Perched in the majestic, deep coastal forests of the Carmel Highlands, this award-winning modern cabin features soaring redwood walls, cantilevered frame lines, and vast glass panels looking straight out into the Pacific marine canyon. Enjoy complete silence and privacy while being minutes from Carmel-by-the-Sea.',
    city: 'Carmel-by-the-Sea',
    neighborhood: 'Carmel Highlands',
    price: 6505,
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2100,
    address: '90 Coast Highway 1, Carmel-by-the-Sea, CA 93923',
    coordinates: { x: 33, y: 48 },
    latitude: 36.5552,
    longitude: -121.9233,
    isAvailable: true,
    availableFrom: '2026-06-20',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', // Lookout forest cabin
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'  // Contemporary kitchen
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pet Friendly'],
    landlord: {
      id: 'landlord-clara',
      name: 'Clara Sterling',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Carmel Resident Host',
      bio: 'Clara preserves historic properties in Carmel. She aims to help creative professionals find deep peace amongst the pines and salt air.',
      rating: 4.88,
      responseRate: '98%',
      responseTime: 'Within 30 minutes'
    },
    tourRooms: [
      {
        id: 'room-highland-lookout',
        name: 'The Crown Canopy Bednest',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
        description: 'Wake up amongst towering redwood crowns with panorama coastline perspectives.',
        hotspots: [
          { id: 'h39', label: 'See Highlands prep area', targetRoomId: 'room-highland-prep', x: 80, y: 65 }
        ]
      },
      {
        id: 'room-highland-prep',
        name: 'Highlands Cookery Room',
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
        description: 'Features slate countertops, premium brass fittings, and open wooden shelving.',
        hotspots: [
          { id: 'h40', label: 'Back to Canopy Bednest', targetRoomId: 'room-highland-lookout', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-18',
    title: 'Ocean Avenue Glass Penthouse',
    description: 'This sleek penthouse towers above Santa Monica\'s glittering Ocean Avenue coastline. Featuring floor-to-ceiling retractable structural glass panes, custom polished white basalt flooring, and automated window coverings. Stepping out onto your private 400 sq ft wrap-around sky deck reveals dynamic sights of the pier lights and Palisades cliffs.',
    city: 'Santa Monica',
    neighborhood: 'Ocean Avenue',
    price: 7900,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1650,
    address: '812 Ocean Avenue, Santa Monica, CA 90403',
    coordinates: { x: 55, y: 76 },
    latitude: 34.0194,
    longitude: -118.4912,
    isAvailable: true,
    availableFrom: '2026-06-18',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', // Glass penthouse
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80'  // Ultra sleek kitchen
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pool', 'Fitness Center', 'Furnished'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-smave-salon',
        name: 'The Glass Wave salon',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        description: 'Clean basalt lines showcasing direct sights of sandy Santa Monica bluffs.',
        hotspots: [
          { id: 'h41', label: 'Go to Sleek Basalt Kitchen', targetRoomId: 'room-smave-kitchen', x: 80, y: 60 }
        ]
      },
      {
        id: 'room-smave-kitchen',
        name: 'Basalt Glass Kitchen',
        image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1600&q=80',
        description: 'Equipped with bespoke white lacquer cabinets, dynamic hoods, and built-in Gaggenau units.',
        hotspots: [
          { id: 'h42', label: 'Return to Wave Salon', targetRoomId: 'room-smave-salon', x: 20, y: 70 }
        ]
      }
    ]
  },
  {
    id: 'prop-19',
    title: 'Palisades Ocean-Bluff Manor',
    description: 'Immersed in Pacific Palisades\' prestigious coastal canyon, this custom estate integrates dramatic, modern architecture with historic California redwoods. It displays high sun ceilings, custom cedar wood walls, and arched entryways. Walk pathways lead directly down to Santa Monica’s most secluded beach breaks.',
    city: 'Santa Monica',
    neighborhood: 'Pacific Palisades',
    price: 9400,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2700,
    address: '15400 Sunset Boulevard, Pacific Palisades, CA 90272',
    coordinates: { x: 55, y: 76 },
    latitude: 34.0194,
    longitude: -118.4912,
    isAvailable: true,
    availableFrom: '2026-07-01',
    hasVirtualTour: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', // Palisades estate front
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'  // Clean white salon
    ],
    amenities: ['Ocean View', 'Private Yard', 'EV Charging', 'Pool', 'Fitness Center', 'Pet Friendly'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-pali-lounge',
        name: 'The Palisades Cedar Parlor',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
        description: 'Centered by a towering fireplace with double height paneling looking towards Santa Monica Bay.',
        hotspots: [
          { id: 'h43', label: 'See Palisades Main Salon', targetRoomId: 'room-pali-salon', x: 60, y: 55 }
        ]
      },
      {
        id: 'room-pali-salon',
        name: 'Palisades Main Salon',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        description: 'Flooded with natural light, featuring museum-grade plaster and oak flooring.',
        hotspots: [
          { id: 'h44', label: 'Return to Cedar Parlor', targetRoomId: 'room-pali-lounge', x: 15, y: 65 }
        ]
      }
    ]
  },
  {
    id: 'prop-20',
    title: 'Del Mar Sunset Penthouse',
    description: 'Commanding views above San Diego\'s glorious Del Mar coastline, this luxury penthouse represents the ultimate in warm Southern California living. Complete with wide folding doors that create a seamless 30-foot opening to your private balcony, custom hardwood paneling, heated stone baths, and modern kitchens.',
    city: 'San Diego',
    neighborhood: 'Del Mar',
    price: 6800,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    address: '1520 Coast Boulevard, Del Mar, CA 92014',
    coordinates: { x: 68, y: 89 },
    latitude: 32.7157,
    longitude: -117.1611,
    isAvailable: true,
    availableFrom: '2026-06-16',
    hasVirtualTour: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80', // Beachfront view
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80'  // Contemporary galley setup
    ],
    amenities: ['Ocean View', 'Private Balcony', 'EV Charging', 'Pool', 'Fitness Center', 'Pet Friendly'],
    landlord: {
      id: 'landlord-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'Southern CA Portfolio Lead',
      bio: 'Sarah leverages deep analytical real-estate insights to manage coastal San Diego penthouses, designing warm client experiences rooted in environmental consciousness.',
      rating: 4.9,
      responseRate: '100%',
      responseTime: 'Within 5 minutes'
    },
    tourRooms: [
      {
        id: 'room-delmar-lounge',
        name: 'The Del Mar Horizon Salon',
        image: 'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1600&q=80',
        description: 'Sweeping beachfront vistas with direct balcony walk-out panels.',
        hotspots: [
          { id: 'h45', label: 'Go to Del Mar Cookery', targetRoomId: 'room-delmar-kitchen', x: 80, y: 60 }
        ]
      },
      {
        id: 'room-delmar-kitchen',
        name: 'Del Mar Cookery Room',
        image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1600&q=80',
        description: 'Professionally equipped with state of the art cooking ranges and a custom espresso station.',
        hotspots: [
          { id: 'h46', label: 'Back to Horizon Salon', targetRoomId: 'room-delmar-lounge', x: 20, y: 70 }
        ]
      }
    ]
  }
];

export const MOCK_CHATS_INITIAL_STATE = [
  {
    propertyId: 'prop-1',
    propertyTitle: 'The Malibu Glass House',
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=150&q=80',
    landlord: PROPERTIES[0].landlord,
    messages: [
      {
        id: 'msg-init-1',
        sender: 'landlord' as const,
        text: "Hello! Welcome to Capital Carbon Beach. I'm Evelyn. Let me know if you would like to arrange an on-site viewing of the Glass House or if you have specific lease duration questions!",
        timestamp: '2026-06-13T10:00:00Z',
        isRead: true
      }
    ]
  },
  {
    propertyId: 'prop-2',
    propertyTitle: 'Spanish Revival Seaside Villa',
    propertyImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=150&q=80',
    landlord: PROPERTIES[1].landlord,
    messages: [
      {
        id: 'msg-init-2',
        sender: 'landlord' as const,
        text: 'Ahoy! Kai here. The Spanish Revival Seaside Villa is absolutely singing with citrus blooms right now. Happy to answer any questions about the gardens, mooring locations, or lease terms.',
        timestamp: '2026-06-13T11:30:00Z',
        isRead: true
      }
    ]
  }
];
