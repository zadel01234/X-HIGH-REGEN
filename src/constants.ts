export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  image: string;
  gallery: string[];
  details: string[];
  sku: string;
  colors?: string[];
  sizes: string[];
  isLimited?: boolean;
  isSoldOut?: boolean;
  collection?: string;
  variant?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'neo-concrete-hoodie',
    name: 'NEO-CONCRETE HOODIE',
    price: 185,
    originalPrice: 240,
    category: 'HOODIES',
    description: '450GSM heavy-duty brushed fleece with reinforced tactical seams and modular hood system.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIHDWreP2c91rZS7ZTOW1M92RT189FMVqkl9z3wtaGKLscdRLkqiz6f5Y4OSdJ7fbw8B7Ki0fS-Ttb--i_gLxpRe5yDE-SHL9heXrKq8wL1pXLDZpPczRp823XxZ7jXxhiLU4NF4TlqNi7bmkYMIeNaVN32CPVUH2Tik6Bft4mXoSRMRu2tSvQo3KxoeqmvKSyvnUa2tfbfJlKpuJ-zc5BppNRPZxgnZNq3JZRLdUsYF-gENu-WWRds7a_vckmjPrgdo9t6cAHveQ',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnWjGq94YzSVGgFV9Ny83Vqps_CTSLkCGjLfSFupYS9yQiNTH69Ot8Kthan0qAQ7YTgPz2BxEv-xKRYQRzcCvQ_Lz_BUKBpvgZPiyYREwIIG0aTAdICh4RqLrRHFGQWp-5F17d-fX6PZd-lS2vI8QUOc_w1aYQPD2F1v-hW6UIfN3eV0Fzvnh2IMg_Ab035FMF390Qg-yUXmSU4DaZZiwDHYPVcwPl68ooKEiWkdEsxHp2byqC83TFlVpdmupITFtP9v44TTHWR4c',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMOECtJZY6MLjI4nRNmHBZNnutmKMpHOlO7JrfWeoEsReyrZ5C4zJdcUWeuXbAsJv3_ZGP9Wr7MtG6cEVzBB1YULxu3KJQ6rCz9d4SJm071iFAIjfnSz1xCoNtQHjxm9gAili5MJtvBT44g3AXTyhou7YweFQUNRSHV-tWKWz-8aLQf3-wK6mSIlff1LRGHjkts4HotITCgjAXkfs7GEtFt5vX2zHTjEHOuS8Rtq0o1XgPO8v1ar9MT745K93f61BQb9kbTcDL-_8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDoV7U010aivB0fnZqSyUTTNu5wznceMm9PZkUgOlLUPRZYcMLCUZ_FbCwvuGmmg3NPB4MWO6b_T4Tk8qBtx6oCfanyQkHC1ynVSw53yXWn4PRz7aSJD-opDHovZYm-SRAoa07_sUVqLN9Tm-uIWS-mMV8vS5Zh1ZnxFEo3-n3oXlKdnVcViBDPp5VPeTWS6dzeZNl-OkNjDIDZJj9OUfgR3Oq7FhToosPBe7UQrU2qgeAzJvalj3Sjirx18UWXNIWC_jVFtzXYo34'
    ],
    details: [
      'HEAVYWEIGHT 500GSM COTTON',
      'TRIPLE-STITCHED DURABILITY',
      'HIDDEN SIDE-SEAM POCKETS'
    ],
    sku: 'ASP-H-0042-V1',
    sizes: ['S', 'M', 'L', 'XL'],
    isLimited: true,
    collection: 'FW24 COLLECTION'
  },
  {
    id: 'base-01-tee',
    name: 'BASE-01 TEE',
    price: 65,
    category: 'T-SHIRTS',
    description: 'Minimalist plain white boxy t-shirt flat lay on industrial metal surface with sharp shadows.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDzUqrlGaLpmH2rKWx6gNOImIZDFcxGc1YboSLwWm3ch4MVN-FYHMDFwtKJ8WovV1_fZIucJbbk6sW_n0baftQ3aPTqVi0YUIJIhpuq3zjxKQDQpJbM2dQEoAzSy0QXrEE1i9_wcfAWO3yJ4ehxO1ZB3EnHa3d2_dUtKSOU5bGHMS64KgnnW4FgQbT2WDZV45ImTK2Fnz4aKbEIoEaCGrWrGILhl4o-9OY99hX-Ram1Q3IGH6atKBLTPNO5x7tt3tdAJbkiYYYMiE',
    gallery: [],
    details: [],
    sku: 'ASP-T-001',
    sizes: ['S', 'M', 'L', 'XL'],
    variant: 'OPTIC WHITE / OVERSIZED'
  },
  {
    id: 'grid-lock-cargo',
    name: 'GRID-LOCK CARGO',
    price: 210,
    category: 'CARGO PANTS',
    description: 'Baggy charcoal cargo pants with multiple tactical pockets and drawstring ankles.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNPZUm4_phZ9BjLlPh7-X1FX05vdp4BPy8J3_kTm3bpXhPVBMBU1tFymIi_Izm1CmmNGEzEifyWVYav2wE43LKgw7AwWt8p2kYHxm136Wd0-oT8TJW-mMDJqjqMFymQPZ3_19yIBUxvx-QL-GjiUOwiO_aNcro9DvI6TkshiLAygkGOrHNj0AK1bd3DLogrC6Y1ADt3ZXLfW2tGpnfoAn45hzYEuDoYoQQrFeRgCHrLoMMqni4ULwy2OAXtFJ-hbIuFjVU5-pNFfw',
    gallery: [],
    details: [],
    sku: 'ASP-P-002',
    sizes: ['30', '32', '34', '36'],
    variant: 'ASPHALT GREY / RELAXED'
  },
  {
    id: 'void-moto-jacket',
    name: 'VOID MOTO JACKET',
    price: 420,
    category: 'OUTERWEAR',
    description: 'High-end black synthetic leather moto jacket with sharp geometric panels and industrial zippers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjhkcTSD6riRGZs27YIQ0hiwlkxxI-3wU60j2VJ2XEsqnbTju7RvLHB05gT-BCxLx6uWZE1Yzi1LSyaDntf8T3_FZIeQ7LoDlKbwXvZBXuAkPZS_Y2PLYce24LStCEg6XFQcQvGVIIt7ohFk45jXo-Jy0JTlEQo6yXWtsIotumTkMpCtQmganBqTLAmQ_Amm0sfZgIo9tkFcy0xBQAW5V_ZTeaSusOoJ9sgjzKc0MGyivpaIkLGjxtmInhNW8gGIeN81PEisKlPQc',
    gallery: [],
    details: [],
    sku: 'ASP-J-003',
    sizes: ['S', 'M', 'L', 'XL'],
    collection: 'STREET SERIES'
  },
  {
    id: 'manifesto-tee',
    name: 'MANIFESTO TEE',
    price: 80,
    category: 'T-SHIRTS',
    description: 'Heavyweight graphic streetwear t-shirt with bold typography print in neon green on back.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv03NSpFBLGpjbKA8UH5zA-jJaUItTWClWAF6MexTMjAMVjbzxVJv764RsBGreECy-CS2Y4VqmtatlZoX8jam3EsjI2Se0DQkgyH62pAdXK4QAtzcRCU2tGPMkng6T5PP-Z1irfY2BCjzjn9PN8ooc847KzVw6H4oyDzb0WqBG7lG8tzS6izzOqaLVc53OwR7dAKYUjlXVOqK-vky7fAOQKhttyNJkeH6n56qLTxM0SxL-2rQ02UIHozlnzZ5UzpYdbhMKOvSeqM8',
    gallery: [],
    details: [],
    sku: 'ASP-T-004',
    sizes: ['S', 'M', 'L', 'XL'],
    variant: 'WASHED BLACK / BOX CUT'
  },
  {
    id: 'struct-tee-01',
    name: 'STRUCT_TEE_01',
    price: 85,
    category: 'T-SHIRTS',
    description: 'Premium white oversized t-shirt with minimalist black graphic typography.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPGsFk93NgNOQSCCwxh63sSvgjTriVNFLZUiRYvjk3pk-hgiXuqeDPhLZ9GimeawZmhRXuobyNUDyo0AI2HXJlfNCOVJMJ1dPG-23Vndb6-uHfXclMk0ZvbSSX3Am4uuB85xrKXMdyng3mO4MXyqFBed4PsAtbs9pHbOyxFR7jZUbLTBNbUhFl4tBL9_fGqfwRRducXqrjZo05GG5-sgPOyx724fxvrwnq4J6t9qDAmErxNb8n2J0mlGRUB6mFIICNqV8HDpHYfq8',
    gallery: [],
    details: [],
    sku: 'ASP-T-005',
    sizes: ['S', 'M', 'L', 'XL'],
    isSoldOut: true,
    collection: 'CORE COLLECTION'
  },
  {
    id: 'asphalt-bomber',
    name: 'ASPHALT_BOMBER',
    price: 240,
    category: 'OUTERWEAR',
    description: 'Heavyweight charcoal grey bomber jacket with technical zippers and modular pockets.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCETFy-QfzlhpjFasGeXNrcZO5lO6prmMeDrIM3EcSpNoq9KRycuX5ePoXChUCfKcj49AOPyfVdk52T3P1sEOyYCE6VhiXdcxSwSsBOf4oE850oAVlzHTZ1IzZHp-r-xAfvbrP8uzro25pBce0ZqRDMEr9KliKylO-gVYWYtxNyxy64a3g-D7i0audJmXcr2LrueSqgjcjWmSr7fNRoXdzGqtUzwN9L_jYUhVA0irzQ5U_OtE2lakGpV1D6gsCFY13h1YNejrpvwxU',
    gallery: [],
    details: [],
    sku: 'ASP-J-006',
    sizes: ['S', 'M', 'L', 'XL'],
    collection: 'OUTERWEAR V2'
  },
  {
    id: 'kinetic-walker',
    name: 'KINETIC_WALKER',
    price: 310,
    category: 'FOOTWEAR',
    description: 'Sleek high-top sneakers in matte black and neon green accents with chunky architectural sole.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP_yJL5HUZTmj_Y2jgXhe8n9iAkVVQlz1PklzSMyp2BE4siNWGe0L38sL90d-OMCwAQdRcTyBaxl1zbUawbopTwSOSFR4dd48Y-pMyVabZY5TDlDnHM_mBJXKaHtfg2-hlB9mjUP57AXi_zbfx-hXSMTeX77b06hfkHkR8JsBX8CJLKOHqOE05_0RHlhgBQA2J0mlOLmtRXeoHjpHhvR1zwg0oxhfuAA8NO3G-IFP65evRXHVYnfVVovWfdPbYYwjCV5pdT-GeQ3g',
    gallery: [],
    details: [],
    sku: 'ASP-F-007',
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    collection: 'FOOTWEAR'
  }
];
