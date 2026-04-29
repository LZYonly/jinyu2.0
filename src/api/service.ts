/**
 * Simple native Fetch wrapper for API requests
 */
const BASE_URL = '/api'; // Placeholder for Django backend

export async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Mock data generator for development until backend is ready
 */
export const mockApi = {
  getProducts: () => Promise.resolve([
    // Advertising Media
    { id: 1, name: 'Self Adhesive Vinyl', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=800&q=80', description: 'Transparent / White / Black Glue / Polymeric types for diverse surfaces.' },
    { 
      id: 6, 
      name: 'PVC Flex Banner', 
      category: 'Advertising Media', 
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80', 
      description: 'Frontlit / Backlit / Blockout / Coated for high-impact outdoor displays.',
      features: [
        'Max width 5 meter wide flex banner without connection',
        'Can be customized according to customer requirements',
        'Weather resistant (anti-UV, rain and frost)',
        'Excellent applicability for different climate',
        'Printable through Vetek, Allwin, Infinity, Flora, Roland, Icontek, DGI printers etc',
        'Loading container: 20ft container (300-400 rolls depending on weight)'
      ],
      specs: {
        itemName: 'PVC Flex Banner',
        modelType: 'Frontlit / Backlit',
        weight: '13 oz (440gsm)',
        yam: '500D x 500D',
        size: '3.2m / 5.0m',
        thread: '9 x 9',
        finishing: 'Glossy / Matte'
      }
    },
    { id: 7, name: 'Cold Lamination Film', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80', description: 'Protective film including 3D cold lamination for graphic longevity.' },
    { id: 8, name: 'One Way Vision Film', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=800&q=80', description: 'Perforated film for high-visibility one-way window advertisements.' },
    { id: 13, name: 'Reflective Sheeting', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?auto=format&fit=crop&w=800&q=80', description: 'Printable and standard reflective sheeting for traffic and safety signs.' },
    { id: 14, name: 'Heat Transfer Vinyl', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1523381235312-3c1a532219c7?auto=format&fit=crop&w=800&q=80', description: 'Premium HTV and heat press paper for textile branding.' },
    { id: 21, name: 'Flag Fabric & Canvas', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', description: 'Specialized fabrics for flags, soft films, and artistic canvas prints.' },
    { id: 22, name: 'Car Wrapping Films', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80', description: 'Carbon fiber, color change, and lamp protection films.' },
    { id: 29, name: 'Window Film', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=800&q=80', description: 'Frosted, Glitter, and Grey Glitter options for decorative glass.' },
    { id: 30, name: 'Cutting Vinyl', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80', description: 'Premium plotter cutting vinyl for signs and window lettering.' },
    { id: 32, name: 'Photo Paper & PP Film', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', description: 'High-gloss photo paper and durable PP film for indoor displays.' },
    { id: 33, name: 'Flexible Magnetic Film', category: 'Advertising Media', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?auto=format&fit=crop&w=800&q=80', description: 'Printable magnetic sheeting for vehicle signs and retail displays.' },
    
    // Advertising Panel
    { id: 2, name: 'PVC Foam Board', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', description: 'Durable plastic board for signage, mounting, and construction.' },
    { id: 4, name: 'Acrylic Sheet', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1590635174360-610190204739?auto=format&fit=crop&w=800&q=80', description: 'Premium high-clarity acrylic for signage and luxury displays.' },
    { id: 9, name: 'Aluminum Composite Panel', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80', description: 'Sturdy sandwich panel for architectural cladding and signage.' },
    { id: 15, name: 'PP Hollow Sheet', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1574015974293-817f0efebb1b?auto=format&fit=crop&w=800&q=80', description: 'Lightweight corrugated sheet for temporary outdoor advertising.' },
    { id: 16, name: 'KT Board', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80', description: 'Paper-faced foam core board for indoor graphic mounting.' },
    { id: 23, name: 'PS & ABS Sheets', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1590635174360-610190204739?auto=format&fit=crop&w=800&q=80', description: 'Polystyrene and ABS double color sheets for industrial use.' },
    { id: 34, name: 'PVC Rigid Sheet', category: 'Advertising Panel', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', description: 'High-density rigid PVC for industrial and construction signage.' },

    // Display Stand
    { id: 3, name: 'Roll Up Banner Stand', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80', description: 'Portable Full Aluminum, Double Side, or Electronic models.' },
    { id: 10, name: 'X-Banner Stands', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80', description: 'DIY / Korean / Standard Gear systems for lightweight displays.' },
    { id: 11, name: 'Slim Light Boxes', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80', description: 'Crystal and Aluminum ultra-thin LED light box solutions.' },
    { id: 18, name: 'Promotion Tables', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1531050171669-055cc0d832c6?auto=format&fit=crop&w=800&q=80', description: 'Aluminum reception desks and PP sampling counters.' },
    { id: 24, name: 'Flagpoles & Banner Stands', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=800&q=80', description: 'Outdoor 5M flagpoles, Lgate banners, and Flying banner stands.' },
    { id: 27, name: 'Poster Stands & Racks', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', description: 'Luxury folding shelves and circular corner poster stands.' },
    { id: 31, name: 'Pop Up Banner', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=800&q=80', description: 'Large scale backdrop systems for professional exhibitions.' },
    { id: 35, name: 'Tripod POP Easel', category: 'Display Stand', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80', description: 'Stable tripod support for boards and poster presentations.' },

    // Accessory
    { id: 5, name: 'LED Power Supplies', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', description: 'Waterproof, Rainproof, and Non-waterproof LED drivers.' },
    { id: 12, name: 'Channel Letter Trims', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80', description: 'Aluminum, Stainless Steel, and Plastic coated trims.' },
    { id: 19, name: 'Grommet Machines', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', description: 'Manual and automatic grommet tools for banner finishing.' },
    { id: 25, name: 'LED Modules & Strips', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581094481221-50798e945c55?auto=format&fit=crop&w=800&q=80', description: '5730 modules and flexible LED strips for signs.' },
    { id: 26, name: 'Professional Sign Glues', category: 'Accessory', image: 'https://images.unsplash.com/photo-1518709282545-21d7b32a2656?auto=format&fit=crop&w=800&q=80', description: 'PVC, Acrylic, Banner welding glues and 3M specialized tapes.' },
    { id: 28, name: 'Sign Making Tools', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', description: 'Cutting mats, squeegees, multi-functional knives, and hot air guns.' },
    { id: 36, name: 'Advertising Nails', category: 'Accessory', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80', description: 'Stainless steel standoff screws for elegant glass and acrylic mounting.' },
  ]),
  getCases: () => Promise.resolve([
    { id: 1, title: 'Global Plaza Cladding Project', location: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Metro Station Signage System', location: 'Frankfurt, Germany', image: 'https://images.unsplash.com/photo-1478148826413-2d5dd396af8c?auto=format&fit=crop&w=800&q=80' },
  ])
};
