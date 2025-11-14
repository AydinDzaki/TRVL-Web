import { Destination } from "../components/destination-card";
import { Review } from "../components/review-section";

export const mockDestinations: Destination[] = [
  {
    id: "1",
    name: "Grand Canyon National Park",
    location: "Arizona, USA",
    image: "https://images.unsplash.com/photo-1689787969007-b8db8ca2c248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB0b3VyaXN0JTIwZGVzdGluYXRpb24lMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU5NTg5OTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "destination",
    rating: 4.8,
    reviews: 2847,
    likes: 15432,
    description: "One of the most spectacular natural wonders in the world, featuring breathtaking views, hiking trails, and diverse wildlife. The Grand Canyon offers an unforgettable experience for visitors of all ages.",
    tags: ["Nature", "Hiking", "Photography", "Family-friendly"],
    coordinates: { lat: 36.0544, lng: -112.1401 }
  },
  {
    id: "2",
    name: "Summer Music Festival",
    location: "Austin, Texas",
    image: "https://images.unsplash.com/photo-1638132704904-58d5ebe85aa5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwZmVzdGl2YWwlMjBldmVudCUyMGNyb3dkfGVufDF8fHx8MTc1OTU4OTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "event",
    rating: 4.6,
    reviews: 892,
    likes: 3247,
    price: "$125 - $300",
    date: "2024-07-15T18:00:00Z",
    description: "A three-day celebration of music featuring top artists from around the world. Experience live performances, food trucks, and an electric atmosphere in the heart of Austin.",
    tags: ["Music", "Festival", "Entertainment", "Food"],
    coordinates: { lat: 30.2672, lng: -97.7431 }
  },
  {
    id: "3",
    name: "Mountain Trail Adventure",
    location: "Rocky Mountains, Colorado",
    image: "https://images.unsplash.com/photo-1648804536048-0a7d8b103bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMHRyYWlsJTIwc2NlbmljfGVufDF8fHx8MTc1OTUwOTUwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "destination",
    rating: 4.7,
    reviews: 1234,
    likes: 8765,
    description: "Challenging hiking trails with stunning mountain vistas, alpine lakes, and wildlife viewing opportunities. Perfect for experienced hikers seeking adventure and natural beauty.",
    tags: ["Hiking", "Adventure", "Mountains", "Wildlife"],
    coordinates: { lat: 40.3428, lng: -105.6836 }
  },
  {
    id: "4",
    name: "Tropical Paradise Beach",
    location: "Maui, Hawaii",
    image: "https://images.unsplash.com/photo-1682502922918-fed575428e3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMHRyb3BpY2FsJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzU5NTg5OTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "destination",
    rating: 4.9,
    reviews: 3456,
    likes: 23456,
    description: "Pristine white sand beaches with crystal clear waters, perfect for swimming, snorkeling, and watching spectacular sunsets. A true tropical paradise.",
    tags: ["Beach", "Swimming", "Snorkeling", "Sunset", "Relaxation"],
    coordinates: { lat: 20.7984, lng: -156.3319 }
  },
  {
    id: "5",
    name: "Art & Culture Walk",
    location: "San Francisco, California",
    image: "https://images.unsplash.com/photo-1689787969007-b8db8ca2c248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB0b3VyaXN0JTIwZGVzdGluYXRpb24lMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU5NTg5OTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "event",
    rating: 4.4,
    reviews: 567,
    likes: 1890,
    price: "Free",
    date: "2024-06-20T10:00:00Z",
    description: "Explore the vibrant street art scene and cultural landmarks of San Francisco. This guided walking tour showcases local artists, historic murals, and hidden cultural gems.",
    tags: ["Art", "Culture", "Walking", "History", "Free"],
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  {
    id: "6",
    name: "Historic Downtown District",
    location: "Charleston, South Carolina",
    image: "https://images.unsplash.com/photo-1638132704904-58d5ebe85aa5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwZmVzdGl2YWwlMjBldmVudCUyMGNyb3dkfGVufDF8fHx8MTc1OTU4OTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "destination",
    rating: 4.5,
    reviews: 987,
    likes: 4321,
    description: "Step back in time in this beautifully preserved historic district featuring antebellum architecture, cobblestone streets, and charming southern hospitality.",
    tags: ["History", "Architecture", "Culture", "Photography"],
    coordinates: { lat: 32.7767, lng: -79.9311 }
  }
];

export const mockReviews: { [destinationId: string]: Review[] } = {
  "1": [
    {
      id: "r1",
      userName: "Sarah Johnson",
      rating: 5,
      comment: "Absolutely breathtaking! The views from the South Rim are incredible. We hiked down partway and it was challenging but so worth it. Make sure to bring plenty of water!",
      date: "2024-03-15T10:30:00Z",
      helpful: 24,
      isHelpful: false
    },
    {
      id: "r2",
      userName: "Mike Chen",
      rating: 4,
      comment: "Amazing natural wonder. The sunrise was spectacular. It can get very crowded during peak season, so arrive early. The visitor center has great educational exhibits.",
      date: "2024-03-10T14:20:00Z",
      helpful: 18,
      isHelpful: true
    }
  ],
  "2": [
    {
      id: "r3",
      userName: "Emily Davis",
      rating: 5,
      comment: "Best music festival I've ever attended! Great lineup, amazing food vendors, and the atmosphere was electric. Already planning to come back next year!",
      date: "2024-02-28T20:15:00Z",
      helpful: 31,
      isHelpful: false
    }
  ],
  "3": [
    {
      id: "r4",
      userName: "David Wilson",
      rating: 5,
      comment: "Challenging but rewarding hike. The alpine lake at the end is pristine and the mountain views are unforgettable. Definitely bring layers as weather can change quickly.",
      date: "2024-03-05T16:45:00Z",
      helpful: 15,
      isHelpful: false
    }
  ],
  "4": [
    {
      id: "r5",
      userName: "Lisa Thompson",
      rating: 5,
      comment: "Paradise found! The water is incredibly clear and warm. Perfect for snorkeling - we saw so many tropical fish. The sunset was magical.",
      date: "2024-03-12T19:30:00Z",
      helpful: 42,
      isHelpful: true
    }
  ]
};

export const availableTags = [
  "Nature", "Hiking", "Photography", "Family-friendly", "Music", "Festival", 
  "Entertainment", "Food", "Adventure", "Mountains", "Wildlife", "Beach", 
  "Swimming", "Snorkeling", "Sunset", "Relaxation", "Art", "Culture", 
  "Walking", "History", "Free", "Architecture"
];

export const availableLocations = [
  "Arizona, USA", "Austin, Texas", "Rocky Mountains, Colorado", 
  "Maui, Hawaii", "San Francisco, California", "Charleston, South Carolina"
];