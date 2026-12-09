import type {
  LaptopBrand,
  LaptopPurpose,
  OrderStatus,
  ReturnStatus,
  UserRole,
} from '@/shared/types/common.types';

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrB_mnAQjExhvGLFEP2QKVHragv5nOfTOfI-ZCdkM-Bogqwh53hsRM2r-TOkqqoHrBdD3lu3_oxewELkGhZqZ_bB5wFiw0vjMCXe5vtf6wlQ4uynIJP3sIYhk3IbB73wGXO82LfQmfE5mAewQtNumMHMZHyFxwvUqjjYhwlqm2ES5Vv02bucyUQr0St585B5keCESHeY58m42jnILYLkfOC63MSQj8mMpESaiCIo6V5jPyU3Ia45',
  asusRog:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKekv6KxoFOJxrMir9gSLLWoa5YHF0_Dp1rdK6i7YYQx29R2VfzV2doUyUFVRodeaMdhTL_FjtmGA3zehqAwoOt9uN9yv2_NBExcMUbgHaIEE29GQ6A9ubAv2prJK9H1yvQQFojf84dsL6MexKKUxbEBWZM1x7GJ5qzhatx5MyH74cU-IBnt3WVy3ZajsNR3LX7erRIA7yssgcG-soNxysmku_vY_mqyaKZxDNDRylRjSL1SihPantcA',
  thinkpad:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjSohOYl3PHx4dIZfdvSK4hEEDqaXMhGBZCH8_Af4cf2uDEmU1NzJmfM-Bu_hvWhc2JX9AKUOYGQWjDpUi8MZydLC1dprzwIFgcZBW8zUGOwJ3Pri6_P1Ra03FSvGIZhwfndwkq9Nia_Dpy6LpRjbL2K39A0ooQdZUuZPXQTGI0leTWwUeZtCbor5tuv1ks2uCfJK02lVVSJE54sVhWfJtfWmAtxmWakQ8pfJ3GT9UQyz4WzO39LVWv2M',
  macbook:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJwte97slmaOxBw7bmESIQJxss1rrZzrzgyXPiUwPAPkEHS79xC_4Rxcf2hgBnjDDdEfGLU6nXFPld2lQliQtJT2vpbycoChRMRZmIr0Jw4O8gpek3ZhRxdBnO9rd0ibfpSvMONbeCYxrwDba2HmCMlX0X7W9gTnXEn0eLdmVbrJiFFIEMV5ffYnAuemZ1kStL9D_Ax1PSseINXla-CGT8UI3e3XFL2lveIQG1XTBQCc4k8Iji_C5ASA',
  hpPavilion:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLJfGhwFUqVi5bSsZyeAk9oItdye4P0R-Dt7Wn2NGd7dk0z-7jZdGNBZzol3AEyXk5WkL2KetVViEqNbnH_BbbC5VOFOlrn9_H54BKeOOcmhz5E3oW7sGekUmKCU4fZBrpkh6wBkZy8gVo5xzFJjF0VKuYk8dTq6iDHkJcFAK3-9HENnstlTyArkX3AWqtm8NcvdBil1DwQpxeEA0mLYmsVCh9ooXWKf84UWovcIkDy-X_NVDrN3CtNHWPqv0',
  dellXps:
    'https://lh3.googleusercontent.com/aida/ALJJyrBMjUnbZRnN95YXcbABCptfd3dSccqbXmE69YlbdHhp5bDrsQLdnrRw0r8cyEHmUuKjXMANwpyHy47eG_56kC915FFfSHLpiF08__KkeEJdXmdcSIl8QW50sZA8zy7LZ7L4rCBInlDCMhCvAa7valEHWC9HigaAt6e5ipoAuX7cu5PBe_1BQ4skRWzhCK9JG3q5zK1_VhkZYiw4aTDcna5JAu0OeQ-Ns0s_PVkmBcYu1ESclHuq9Skn1g',
};

export interface MockSessionUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  phoneVerified: boolean;
  role: UserRole;
  mfaEnabled: boolean;
}

export interface MockProduct {
  id: string;
  slug: string;
  sku: string;
  brand: LaptopBrand;
  name: string;
  shortSpecs: string;
  priceLkr: number;
  stock: number;
  reserved: number;
  active: boolean;
  purpose: LaptopPurpose[];
  image: string;
  gallery: string[];
  featured?: boolean;
  overview: string;
  serialPrefix: string;
  specs: {
    processor: string;
    ram: string;
    ramGb: number;
    storage: string;
    graphics: string;
    display: string;
    os: string;
    battery: string;
    connectivity: string;
    ports: string;
    weight: string;
    warranty: string;
  };
}

export interface MockCartItem {
  productId: string;
  quantity: number;
}

export interface MockAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface MockDistrictRule {
  district: string;
  feeLkr: number;
  etaDays: string;
}

export interface MockOrderItem {
  productId: string;
  sku: string;
  name: string;
  brand: LaptopBrand;
  quantity: number;
  unitPriceLkr: number;
  serialNumber?: string;
}

export interface MockOrder {
  id: string;
  ref: string;
  createdAt: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  address: MockAddress;
  items: MockOrderItem[];
  subtotalLkr: number;
  deliveryFeeLkr: number;
  totalLkr: number;
  status: OrderStatus;
  assignedDriver?: string;
  attempts: number;
  lastAttemptNote?: string;
  deliveredAt?: string;
}

export interface MockReturn {
  id: string;
  orderId: string;
  orderRef: string;
  customerName: string;
  productName: string;
  reason: string;
  status: ReturnStatus;
  amountLkr: number;
  includeDeliveryFee: boolean;
  createdAt: string;
}

export interface MockAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  detail: string;
}

export interface MockStockMovement {
  id: string;
  timestamp: string;
  sku: string;
  productName: string;
  delta: number;
  reason: string;
  actor: string;
}

export interface MockStoreData {
  user: MockSessionUser | null;
  products: MockProduct[];
  cart: MockCartItem[];
  addresses: MockAddress[];
  districtRules: MockDistrictRule[];
  orders: MockOrder[];
  returns: MockReturn[];
  auditLogs: MockAuditLog[];
  stockMovements: MockStockMovement[];
}

const STORAGE_KEY = 'laptophub_blueprint_db_v1';

const DEFAULT_DB: MockStoreData = {
  user: {
    id: 'usr-kasun',
    name: 'Kasun Perera',
    email: 'kasun.perera@example.lk',
    phone: '+94771234567',
    phoneVerified: true,
    role: 'ADMIN', // Allows exploring storefront, checkout, admin & delivery seamlessly
    mfaEnabled: true,
  },
  products: [
    {
      id: 'asus-rog-strix-g16',
      slug: 'asus-rog-strix-g16-2025',
      sku: 'LTH-ASU-G16-4060',
      brand: 'ASUS',
      name: 'ROG Strix G16 (2025)',
      shortSpecs: 'Core i7-14650HX • 16GB • 1TB SSD • RTX 4060',
      priceLkr: 549000,
      stock: 9,
      reserved: 2,
      active: true,
      purpose: ['Gaming', 'Creator'],
      image: IMAGES.asusRog,
      gallery: [IMAGES.asusRog, IMAGES.hero, IMAGES.dellXps],
      featured: true,
      overview:
        'Built for high-FPS competitive gaming and 3D rendering, the ROG Strix G16 pairs a 14th Gen Intel Core i7-14650HX processor with NVIDIA GeForce RTX 4060 graphics and ROG Intelligent Cooling.',
      serialPrefix: 'SN-ASU-G16',
      specs: {
        processor: 'Intel Core i7-14650HX (16 Cores, up to 5.2 GHz)',
        ram: '16GB DDR5-5600 SO-DIMM',
        ramGb: 16,
        storage: '1TB PCIe 4.0 NVMe M.2 SSD',
        graphics: 'NVIDIA GeForce RTX 4060 8GB GDDR6 (140W TGP)',
        display: '16.0" FHD+ (1920×1200) IPS 165Hz, 100% sRGB, G-Sync',
        os: 'Windows 11 Home 64-bit',
        battery: '90Wh 4-Cell Li-ion (Fast Charge)',
        connectivity: 'Wi-Fi 6E (802.11ax), Bluetooth 5.3, RJ45 Gigabit LAN',
        ports: '1× Thunderbolt 4, 1× USB-C 3.2 Gen 2, 2× USB-A 3.2, HDMI 2.1, Audio Jack',
        weight: '2.50 kg',
        warranty: '2-Year ASUS Official Sri Lanka Warranty',
      },
    },
    {
      id: 'lenovo-thinkpad-x1-carbon',
      slug: 'lenovo-thinkpad-x1-carbon-gen-11',
      sku: 'LTH-LEN-X1C11-I7',
      brand: 'Lenovo',
      name: 'ThinkPad X1 Carbon Gen 11',
      shortSpecs: 'Core i7-1365U • 16GB • 512GB NVMe SSD',
      priceLkr: 485000,
      stock: 6,
      reserved: 1,
      active: true,
      purpose: ['Business'],
      image: IMAGES.thinkpad,
      gallery: [IMAGES.thinkpad, IMAGES.dellXps, IMAGES.macbook],
      featured: true,
      overview:
        'Engineered for mobile professionals, the ThinkPad X1 Carbon Gen 11 combines Intel vPro 13th Gen performance with an ultra-lightweight 1.12 kg carbon-fiber chassis and military-grade durability.',
      serialPrefix: 'SN-LEN-X1C',
      specs: {
        processor: 'Intel Core i7-1365U (10 Cores, up to 5.2 GHz)',
        ram: '16GB LPDDR5-6400 (Dual-channel)',
        ramGb: 16,
        storage: '512GB PCIe Gen 4 NVMe SSD',
        graphics: 'Integrated Intel Iris Xe Graphics',
        display: '14.0" WUXGA (1920×1200) IPS Anti-Glare, 400 nits',
        os: 'Windows 11 Pro 64-bit',
        battery: '57Wh Li-Polymer (Rapid Charge, up to 13 hrs)',
        connectivity: 'Wi-Fi 6E AX211, Bluetooth 5.1',
        ports: '2× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.1, Audio Jack',
        weight: '1.12 kg',
        warranty: '3-Year Manufacturer Warranty',
      },
    },
    {
      id: 'apple-macbook-pro-14-m3',
      slug: 'apple-macbook-pro-14-m3',
      sku: 'LTH-APL-MBP14-M3',
      brand: 'Apple',
      name: 'MacBook Pro 14 M3',
      shortSpecs: 'Apple M3 8-Core • 16GB • 512GB SSD',
      priceLkr: 615000,
      stock: 7,
      reserved: 1,
      active: true,
      purpose: ['Creator', 'Business'],
      image: IMAGES.macbook,
      gallery: [IMAGES.macbook, IMAGES.hero, IMAGES.dellXps],
      featured: true,
      overview:
        'Featuring the Apple M3 chip with hardware-accelerated ray tracing and a 120Hz Liquid Retina XDR display, the MacBook Pro 14 delivers silent efficiency and all-day battery life for studio and executive workloads.',
      serialPrefix: 'SN-APL-MBP',
      specs: {
        processor: 'Apple M3 (8-Core CPU, 10-Core GPU, 16-Core Neural Engine)',
        ram: '16GB Unified Memory',
        ramGb: 16,
        storage: '512GB SSD',
        graphics: 'Apple 10-Core Integrated GPU',
        display: '14.2" Liquid Retina XDR (3024×1964) ProMotion 120Hz, 1600 nits peak',
        os: 'macOS Sonoma',
        battery: '70Wh Lithium-Polymer (Up to 22 hrs)',
        connectivity: 'Wi-Fi 6E (802.11ax), Bluetooth 5.3',
        ports: '2× Thunderbolt / USB 4, HDMI, SDXC Card Slot, MagSafe 3, 3.5mm Jack',
        weight: '1.55 kg',
        warranty: '1-Year Apple Care Warranty',
      },
    },
    {
      id: 'hp-pavilion-15-13th',
      slug: 'hp-pavilion-15-13th-gen',
      sku: 'LTH-HP-PAV15-I5',
      brand: 'HP',
      name: 'Pavilion 15 (13th Gen)',
      shortSpecs: 'Core i5-1335U • 16GB • 512GB NVMe SSD',
      priceLkr: 248500,
      stock: 2,
      reserved: 1,
      active: true,
      purpose: ['Student', 'Everyday'],
      image: IMAGES.hpPavilion,
      gallery: [IMAGES.hpPavilion, IMAGES.dellXps, IMAGES.thinkpad],
      featured: true,
      overview:
        'Designed for university coursework and dependable everyday multitasking, the HP Pavilion 15 pairs a 13th Gen Intel Core i5 processor with 16GB memory and fast B&O-tuned dual speakers.',
      serialPrefix: 'SN-HP-PAV15',
      specs: {
        processor: 'Intel Core i5-1335U (10 Cores, up to 4.6 GHz)',
        ram: '16GB DDR4-3200',
        ramGb: 16,
        storage: '512GB PCIe NVMe M.2 SSD',
        graphics: 'Intel Iris Xe Graphics',
        display: '15.6" FHD (1920×1080) IPS Micro-Edge Anti-Glare, 250 nits',
        os: 'Windows 11 Home 64-bit',
        battery: '41Wh 3-Cell Li-ion (Up to 8.5 hrs)',
        connectivity: 'Wi-Fi 6 (2x2), Bluetooth 5.3',
        ports: '1× USB-C 10Gbps, 2× USB-A 5Gbps, HDMI 2.1, Headphone/Mic Combo',
        weight: '1.75 kg',
        warranty: '2-Year HP Authorized Sri Lanka Warranty',
      },
    },
    {
      id: 'asus-zenbook-14-oled',
      slug: 'asus-zenbook-14-oled-ux3405',
      sku: 'LTH-ASU-UX3405',
      brand: 'ASUS',
      name: 'Zenbook 14 OLED (UX3405)',
      shortSpecs: 'Core Ultra 7 155H • 16GB • 1TB NVMe SSD',
      priceLkr: 398000,
      stock: 11,
      reserved: 2,
      active: true,
      purpose: ['Business', 'Creator', 'Student'],
      image: IMAGES.dellXps,
      gallery: [IMAGES.dellXps, IMAGES.hero, IMAGES.macbook],
      overview:
        'An ultra-slim 1.2 kg aluminum ultrabook featuring an Intel Core Ultra 7 processor with dedicated AI NPU acceleration and a 3K 120Hz ASUS Lumina OLED panel.',
      serialPrefix: 'SN-ASU-UX34',
      specs: {
        processor: 'Intel Core Ultra 7 155H (16 Cores, Intel AI Boost NPU)',
        ram: '16GB LPDDR5X-7467',
        ramGb: 16,
        storage: '1TB M.2 NVMe PCIe 4.0 SSD',
        graphics: 'Intel Arc Graphics',
        display: '14.0" 3K (2880×1800) OLED 120Hz, 100% DCI-P3, 600 nits HDR',
        os: 'Windows 11 Home 64-bit',
        battery: '75Wh 4-Cell Li-ion (Up to 15 hrs)',
        connectivity: 'Wi-Fi 6E, Bluetooth 5.3',
        ports: '2× Thunderbolt 4, 1× USB-A 3.2 Gen 1, HDMI 2.1, Audio Jack',
        weight: '1.20 kg',
        warranty: '2-Year ASUS Official Sri Lanka Warranty',
      },
    },
    {
      id: 'asus-tuf-gaming-a15',
      slug: 'asus-tuf-gaming-a15-fa507',
      sku: 'LTH-ASU-FA507',
      brand: 'ASUS',
      name: 'TUF Gaming A15 (FA507)',
      shortSpecs: 'Ryzen 7 7735HS • 16GB • 512GB • RTX 4050',
      priceLkr: 365000,
      stock: 0,
      reserved: 0,
      active: true,
      purpose: ['Gaming'],
      image: IMAGES.thinkpad,
      gallery: [IMAGES.thinkpad, IMAGES.asusRog],
      overview:
        'Military-grade gaming durability with AMD Ryzen 7 7735HS processing power, GeForce RTX 4050 MUX-switch graphics, and dual Arc Flow cooling fans.',
      serialPrefix: 'SN-ASU-A15',
      specs: {
        processor: 'AMD Ryzen 7 7735HS (8 Cores / 16 Threads, up to 4.75 GHz)',
        ram: '16GB DDR5-4800',
        ramGb: 16,
        storage: '512GB PCIe 4.0 NVMe SSD',
        graphics: 'NVIDIA GeForce RTX 4050 6GB GDDR6 (140W)',
        display: '15.6" FHD (1920×1080) 144Hz Adaptive-Sync IPS',
        os: 'Windows 11 Home 64-bit',
        battery: '90Wh 4-Cell Li-ion',
        connectivity: 'Wi-Fi 6, Bluetooth 5.2, Gigabit Ethernet',
        ports: '1× USB4 Type-C, 1× USB-C 3.2, 2× USB-A 3.2, HDMI 2.1, RJ45',
        weight: '2.20 kg',
        warranty: '2-Year ASUS Official Sri Lanka Warranty',
      },
    },
    {
      id: 'dell-xps-13-9340',
      slug: 'dell-xps-13-9340',
      sku: 'LTH-DEL-XPS9340',
      brand: 'Dell',
      name: 'XPS 13 9340',
      shortSpecs: 'Core Ultra 7 155H • 32GB • 1TB NVMe SSD',
      priceLkr: 575000,
      stock: 3,
      reserved: 1,
      active: true,
      purpose: ['Business', 'Creator'],
      image: IMAGES.dellXps,
      gallery: [IMAGES.dellXps, IMAGES.hero],
      overview:
        'CNC-machined aluminum minimalism with Gorilla Glass 3 palm rest, seamless capacitive touch function row, and 32GB high-bandwidth memory for demanding executives and designers.',
      serialPrefix: 'SN-DEL-9340',
      specs: {
        processor: 'Intel Core Ultra 7 155H (16 Cores, up to 4.8 GHz)',
        ram: '32GB LPDDR5X-7467',
        ramGb: 32,
        storage: '1TB M.2 PCIe NVMe SSD',
        graphics: 'Intel Arc Graphics',
        display: '13.4" QHD+ (2560×1600) InfinityEdge 120Hz Anti-Reflective',
        os: 'Windows 11 Pro 64-bit',
        battery: '55Wh 3-Cell (ExpressCharge)',
        connectivity: 'Intel Killer Wi-Fi 7 BE1750, Bluetooth 5.4',
        ports: '2× Thunderbolt 4 (DisplayPort 2.1 & Power Delivery)',
        weight: '1.19 kg',
        warranty: '3-Year Dell ProSupport Warranty',
      },
    },
    {
      id: 'lenovo-loq-15-gaming',
      slug: 'lenovo-loq-15irx9-gaming',
      sku: 'LTH-LEN-LOQ15',
      brand: 'Lenovo',
      name: 'LOQ 15IRX9 Gaming',
      shortSpecs: 'Core i7-13650HX • 16GB • 512GB • RTX 4050',
      priceLkr: 389000,
      stock: 14,
      reserved: 2,
      active: true,
      purpose: ['Gaming', 'Student'],
      image: IMAGES.asusRog,
      gallery: [IMAGES.asusRog, IMAGES.thinkpad],
      overview:
        'Engineered with Lenovo LA1 AI thermal tuning and hyperchamber cooling, the LOQ 15IRX9 offers desktop-class HX performance for engineering students and gamers.',
      serialPrefix: 'SN-LEN-LOQ',
      specs: {
        processor: 'Intel Core i7-13650HX (14 Cores, up to 4.9 GHz)',
        ram: '16GB DDR5-4800',
        ramGb: 16,
        storage: '512GB PCIe 4.0 NVMe SSD',
        graphics: 'NVIDIA GeForce RTX 4050 6GB GDDR6 (105W)',
        display: '15.6" FHD (1920×1080) IPS 144Hz, 100% sRGB',
        os: 'Windows 11 Home 64-bit',
        battery: '60Wh Rapid Charge Pro',
        connectivity: 'Wi-Fi 6, Bluetooth 5.2, Gigabit LAN',
        ports: '1× USB-C 3.2 Gen 2, 3× USB-A 3.2, HDMI 2.1, RJ45, Audio Jack',
        weight: '2.38 kg',
        warranty: '2-Year Lenovo Official Warranty',
      },
    },
    {
      id: 'acer-aspire-5-student',
      slug: 'acer-aspire-5-a515-58m',
      sku: 'LTH-ACR-A515',
      brand: 'Acer',
      name: 'Aspire 5 (A515-58M)',
      shortSpecs: 'Core i5-1335U • 8GB • 512GB NVMe SSD',
      priceLkr: 199500,
      stock: 18,
      reserved: 2,
      active: true,
      purpose: ['Student', 'Everyday'],
      image: IMAGES.hpPavilion,
      gallery: [IMAGES.hpPavilion, IMAGES.dellXps],
      overview:
        'Accessible, dependable everyday computing with quiet TwinAir cooling, Thunderbolt 4 connectivity, and crisp Full HD display—ideal for Sri Lankan university students and home offices.',
      serialPrefix: 'SN-ACR-A515',
      specs: {
        processor: 'Intel Core i5-1335U (10 Cores, up to 4.6 GHz)',
        ram: '8GB LPDDR5',
        ramGb: 8,
        storage: '512GB PCIe Gen 4 NVMe SSD',
        graphics: 'Intel Iris Xe Graphics',
        display: '15.6" FHD (1920×1080) IPS ComfyView',
        os: 'Windows 11 Home 64-bit',
        battery: '50Wh Li-ion (Up to 10 hrs)',
        connectivity: 'Wi-Fi 6E, Bluetooth 5.2',
        ports: '1× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.1, Audio Jack',
        weight: '1.78 kg',
        warranty: '2-Year Acer Authorized Warranty',
      },
    },
    {
      id: 'msi-katana-15-b13v',
      slug: 'msi-katana-15-b13v',
      sku: 'LTH-MSI-KAT15',
      brand: 'MSI',
      name: 'Katana 15 B13V',
      shortSpecs: 'Core i7-13620H • 32GB • 1TB • RTX 4070',
      priceLkr: 595000,
      stock: 5,
      reserved: 1,
      active: true,
      purpose: ['Gaming', 'Creator'],
      image: IMAGES.asusRog,
      gallery: [IMAGES.asusRog, IMAGES.hero],
      overview:
        'Equipped with Cooler Boost 5 shared-pipe architecture and an RTX 4070 GPU paired with 32GB DDR5 RAM for uncompromising 1440p gaming and heavy simulation workflows.',
      serialPrefix: 'SN-MSI-KAT',
      specs: {
        processor: 'Intel Core i7-13620H (10 Cores, up to 4.9 GHz)',
        ram: '32GB DDR5-5200',
        ramGb: 32,
        storage: '1TB NVMe PCIe Gen4 SSD',
        graphics: 'NVIDIA GeForce RTX 4070 8GB GDDR6',
        display: '15.6" QHD (2560×1440) 165Hz, 100% DCI-P3',
        os: 'Windows 11 Home 64-bit',
        battery: '53.5Wh 3-Cell',
        connectivity: 'Wi-Fi 6, Bluetooth 5.2, Gb LAN',
        ports: '1× USB-C 3.2 (DP), 2× USB-A 3.2, 1× USB 2.0, HDMI 2.1, RJ45',
        weight: '2.25 kg',
        warranty: '2-Year MSI Sri Lanka Warranty',
      },
    },
    {
      id: 'apple-macbook-air-13-m3',
      slug: 'apple-macbook-air-13-m3',
      sku: 'LTH-APL-MBA13-M3',
      brand: 'Apple',
      name: 'MacBook Air 13 M3',
      shortSpecs: 'Apple M3 8-Core • 8GB • 256GB SSD',
      priceLkr: 358000,
      stock: 15,
      reserved: 1,
      active: true,
      purpose: ['Student', 'Everyday', 'Business'],
      image: IMAGES.macbook,
      gallery: [IMAGES.macbook, IMAGES.hero],
      overview:
        'Fanless, whisper-quiet, and 11.3 mm thin, the MacBook Air 13 with M3 delivers up to 18 hours of battery life and MagSafe charging for campus, travel, and daily productivity.',
      serialPrefix: 'SN-APL-MBA',
      specs: {
        processor: 'Apple M3 (8-Core CPU, 8-Core GPU)',
        ram: '8GB Unified Memory',
        ramGb: 8,
        storage: '256GB SSD',
        graphics: 'Apple 8-Core Integrated GPU',
        display: '13.6" Liquid Retina (2560×1664) True Tone, 500 nits',
        os: 'macOS Sonoma',
        battery: '52.6Wh Li-Polymer (Up to 18 hrs)',
        connectivity: 'Wi-Fi 6E, Bluetooth 5.3',
        ports: '2× Thunderbolt / USB 4, MagSafe 3, 3.5mm Headphone Jack',
        weight: '1.24 kg',
        warranty: '1-Year Apple Care Warranty',
      },
    },
    {
      id: 'hp-elitebook-840-g10',
      slug: 'hp-elitebook-840-g10',
      sku: 'LTH-HP-EB840-G10',
      brand: 'HP',
      name: 'EliteBook 840 G10',
      shortSpecs: 'Core i7-1355U • 16GB • 512GB NVMe SSD',
      priceLkr: 442000,
      stock: 10,
      reserved: 0,
      active: true,
      purpose: ['Business'],
      image: IMAGES.thinkpad,
      gallery: [IMAGES.thinkpad, IMAGES.hpPavilion],
      overview:
        'Enterprise-grade HP Wolf Security, 5MP auto-framing conference camera, and aluminum unibody chassis tailored for corporate teams in Sri Lanka.',
      serialPrefix: 'SN-HP-EB840',
      specs: {
        processor: 'Intel Core i7-1355U (10 Cores, up to 5.0 GHz)',
        ram: '16GB DDR5-5200',
        ramGb: 16,
        storage: '512GB PCIe Gen 4 NVMe SSD',
        graphics: 'Intel Iris Xe Graphics',
        display: '14.0" WUXGA (1920×1200) IPS Anti-Glare, 400 nits',
        os: 'Windows 11 Pro 64-bit',
        battery: '51Wh 3-Cell Long Life',
        connectivity: 'Wi-Fi 6E AX211, Bluetooth 5.3',
        ports: '2× Thunderbolt 4, 2× USB-A 5Gbps, HDMI 2.1, SmartCard',
        weight: '1.36 kg',
        warranty: '3-Year HP Next-Business-Day Warranty',
      },
    },
  ],
  cart: [
    { productId: 'lenovo-thinkpad-x1-carbon', quantity: 1 },
    { productId: 'hp-pavilion-15-13th', quantity: 1 },
  ],
  addresses: [
    {
      id: 'addr-home',
      label: 'Home (Default)',
      recipientName: 'Kasun Perera',
      phone: '077 123 4567',
      street: 'No. 18, Temple Road, Maharagama',
      city: 'Maharagama',
      district: 'Colombo',
      postalCode: '10280',
      isDefault: true,
    },
    {
      id: 'addr-office',
      label: 'Office',
      recipientName: 'Kasun Perera',
      phone: '077 123 4567',
      street: 'Level 4, WTC East Tower, Colombo 01',
      city: 'Colombo 01',
      district: 'Colombo',
      postalCode: '00100',
      isDefault: false,
    },
  ],
  districtRules: [
    { district: 'Colombo', feeLkr: 750, etaDays: '1–2 business days' },
    { district: 'Gampaha', feeLkr: 950, etaDays: '1–2 business days' },
    { district: 'Kalutara', feeLkr: 1050, etaDays: '2–3 business days' },
    { district: 'Kandy', feeLkr: 1200, etaDays: '2–3 business days' },
    { district: 'Galle', feeLkr: 1200, etaDays: '2–3 business days' },
    { district: 'Kurunegala', feeLkr: 1300, etaDays: '2–4 business days' },
    { district: 'Matara', feeLkr: 1350, etaDays: '3–4 business days' },
    { district: 'Ratnapura', feeLkr: 1350, etaDays: '3–4 business days' },
    { district: 'Anuradhapura', feeLkr: 1500, etaDays: '3–5 business days' },
    { district: 'Jaffna', feeLkr: 1650, etaDays: '4–5 business days' },
  ],
  orders: [
    {
      id: 'ord-0419',
      ref: 'LTH-2026-0419',
      createdAt: '2026-12-08T09:15:00+05:30',
      customerId: 'usr-kasun',
      customerName: 'Kasun Perera',
      customerPhone: '+94 77 123 4567',
      address: {
        id: 'addr-home',
        label: 'Home (Default)',
        recipientName: 'Kasun Perera',
        phone: '077 123 4567',
        street: 'No. 18, Temple Road, Maharagama',
        city: 'Maharagama',
        district: 'Colombo',
        postalCode: '10280',
        isDefault: true,
      },
      items: [
        {
          productId: 'lenovo-thinkpad-x1-carbon',
          sku: 'LTH-LEN-X1C11-I7',
          name: 'ThinkPad X1 Carbon Gen 11',
          brand: 'Lenovo',
          quantity: 1,
          unitPriceLkr: 485000,
          serialNumber: 'SN-LEN-X1C-88412',
        },
        {
          productId: 'hp-pavilion-15-13th',
          sku: 'LTH-HP-PAV15-I5',
          name: 'Pavilion 15 (13th Gen)',
          brand: 'HP',
          quantity: 1,
          unitPriceLkr: 248500,
          serialNumber: 'SN-HP-PAV15-39104',
        },
      ],
      subtotalLkr: 733500,
      deliveryFeeLkr: 750,
      totalLkr: 734250,
      status: 'Out for delivery',
      assignedDriver: 'R. Fernando',
      attempts: 1,
    },
    {
      id: 'ord-0418',
      ref: 'LTH-2026-0418',
      createdAt: '2026-12-07T16:40:00+05:30',
      customerId: 'usr-dilini',
      customerName: 'Dilini Jayawardena',
      customerPhone: '+94 71 845 2290',
      address: {
        id: 'addr-dilini',
        label: 'Home',
        recipientName: 'Dilini Jayawardena',
        phone: '071 845 2290',
        street: '142 Peradeniya Road',
        city: 'Kandy',
        district: 'Kandy',
        postalCode: '20000',
      },
      items: [
        {
          productId: 'asus-zenbook-14-oled',
          sku: 'LTH-ASU-UX3405',
          name: 'Zenbook 14 OLED (UX3405)',
          brand: 'ASUS',
          quantity: 1,
          unitPriceLkr: 398000,
          serialNumber: 'SN-ASU-UX34-77219',
        },
      ],
      subtotalLkr: 398000,
      deliveryFeeLkr: 1200,
      totalLkr: 399200,
      status: 'Out for delivery',
      assignedDriver: 'R. Fernando',
      attempts: 1,
    },
    {
      id: 'ord-0402',
      ref: 'LTH-2026-0402',
      createdAt: '2026-12-04T11:20:00+05:30',
      customerId: 'usr-sahan',
      customerName: 'Sahan Wickramasinghe',
      customerPhone: '+94 76 509 8812',
      address: {
        id: 'addr-sahan',
        label: 'Residence',
        recipientName: 'Sahan Wickramasinghe',
        phone: '076 509 8812',
        street: '45 Station Road, Negombo',
        city: 'Negombo',
        district: 'Gampaha',
        postalCode: '11500',
      },
      items: [
        {
          productId: 'lenovo-loq-15-gaming',
          sku: 'LTH-LEN-LOQ15',
          name: 'LOQ 15IRX9 Gaming',
          brand: 'Lenovo',
          quantity: 1,
          unitPriceLkr: 389000,
          serialNumber: 'SN-LEN-LOQ-55019',
        },
      ],
      subtotalLkr: 389000,
      deliveryFeeLkr: 950,
      totalLkr: 389950,
      status: 'Return to store',
      assignedDriver: 'R. Fernando',
      attempts: 3,
      lastAttemptNote: 'Recipient unavailable at premises across 3 scheduled delivery windows.',
    },
    {
      id: 'ord-0398',
      ref: 'LTH-2026-0398',
      createdAt: '2026-12-06T14:10:00+05:30',
      customerId: 'usr-kasun',
      customerName: 'Kasun Perera',
      customerPhone: '+94 77 123 4567',
      address: {
        id: 'addr-office',
        label: 'Office',
        recipientName: 'Kasun Perera',
        phone: '077 123 4567',
        street: 'Level 4, WTC East Tower, Colombo 01',
        city: 'Colombo 01',
        district: 'Colombo',
        postalCode: '00100',
      },
      items: [
        {
          productId: 'apple-macbook-pro-14-m3',
          sku: 'LTH-APL-MBP14-M3',
          name: 'MacBook Pro 14 M3',
          brand: 'Apple',
          quantity: 1,
          unitPriceLkr: 615000,
          serialNumber: 'SN-APL-MBP-90211',
        },
      ],
      subtotalLkr: 615000,
      deliveryFeeLkr: 750,
      totalLkr: 615750,
      status: 'Delivered',
      assignedDriver: 'R. Fernando',
      attempts: 1,
      deliveredAt: '2026-12-07T11:45:00+05:30',
    },
    {
      id: 'ord-0417',
      ref: 'LTH-2026-0417',
      createdAt: '2026-12-08T10:02:00+05:30',
      customerId: 'usr-nadeesha',
      customerName: 'Nadeesha Gunasekara',
      customerPhone: '+94 77 443 9981',
      address: {
        id: 'addr-nadeesha',
        label: 'Home',
        recipientName: 'Nadeesha Gunasekara',
        phone: '077 443 9981',
        street: '19 Kandy Road, Kadawatha',
        city: 'Kadawatha',
        district: 'Gampaha',
        postalCode: '11850',
      },
      items: [
        {
          productId: 'acer-aspire-5-student',
          sku: 'LTH-ACR-A515',
          name: 'Aspire 5 (A515-58M)',
          brand: 'Acer',
          quantity: 1,
          unitPriceLkr: 199500,
        },
      ],
      subtotalLkr: 199500,
      deliveryFeeLkr: 950,
      totalLkr: 200450,
      status: 'Pending',
      attempts: 0,
    },
  ],
  returns: [
    {
      id: 'ret-01',
      orderId: 'ord-0398',
      orderRef: 'LTH-2026-0398',
      customerName: 'Kasun Perera',
      productName: 'MacBook Pro 14 M3',
      reason: 'Dead pixel cluster noticed on unboxing inspection',
      status: 'Awaiting inspection',
      amountLkr: 615750,
      includeDeliveryFee: true,
      createdAt: '2026-12-07',
    },
    {
      id: 'ret-02',
      orderId: 'ord-0375',
      orderRef: 'LTH-2026-0375',
      customerName: 'Chathura De Silva',
      productName: 'Dell XPS 13 9340',
      reason: 'Customer requested upgrade to 32GB workstation SKU',
      status: 'Awaiting inspection',
      amountLkr: 575000,
      includeDeliveryFee: false,
      createdAt: '2026-12-06',
    },
    {
      id: 'ret-03',
      orderId: 'ord-0369',
      orderRef: 'LTH-2026-0369',
      customerName: 'Malith Bandara',
      productName: 'Acer Aspire 5 (A515-58M)',
      reason: 'Unopened box return within 7-day window',
      status: 'Approved',
      amountLkr: 199500,
      includeDeliveryFee: false,
      createdAt: '2026-12-05',
    },
  ],
  auditLogs: [
    {
      id: 'log-1',
      timestamp: '2026-12-08T10:02:00+05:30',
      actor: 'Nadeesha Gunasekara',
      role: 'Customer',
      action: 'COD Order Placed',
      detail: 'Order LTH-2026-0417 submitted for Rs. 200,450 (Gampaha).',
    },
    {
      id: 'log-2',
      timestamp: '2026-12-08T09:30:00+05:30',
      actor: 'Nimal Silva',
      role: 'Admin',
      action: 'Courier Dispatched',
      detail: 'Assigned LTH-2026-0419 (SN-LEN-X1C-88412, SN-HP-PAV15-39104) to R. Fernando.',
    },
    {
      id: 'log-3',
      timestamp: '2026-12-07T17:15:00+05:30',
      actor: 'R. Fernando',
      role: 'Delivery',
      action: '3rd Attempt Failed',
      detail: 'Order LTH-2026-0402 flagged for Return to Store inspection.',
    },
    {
      id: 'log-4',
      timestamp: '2026-12-07T11:45:00+05:30',
      actor: 'R. Fernando',
      role: 'Delivery',
      action: 'COD Collected & Delivered',
      detail: 'Collected Rs. 615,750 in cash for LTH-2026-0398.',
    },
  ],
  stockMovements: [
    {
      id: 'mov-1',
      timestamp: '2026-12-08T09:30:00+05:30',
      sku: 'LTH-LEN-X1C11-I7',
      productName: 'ThinkPad X1 Carbon Gen 11',
      delta: -1,
      reason: 'Shipped with order LTH-2026-0419',
      actor: 'Nimal Silva',
    },
    {
      id: 'mov-2',
      timestamp: '2026-12-07T14:00:00+05:30',
      sku: 'LTH-ASU-UX3405',
      productName: 'Zenbook 14 OLED (UX3405)',
      delta: 5,
      reason: 'Colombo warehouse restock shipment',
      actor: 'Nimal Silva',
    },
  ],
};

export function readMockDb(): MockStoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DB);
    return JSON.parse(raw) as MockStoreData;
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function writeMockDb(next: MockStoreData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (err) {
    if (err instanceof DOMException && err.name === 'QuotaExceededError') {
      throw new Error(
        'Browser storage limit reached. Try removing unused gallery images or uploading smaller photos.'
      );
    }
    throw err;
  }
}

export function resetMockDb(): void {
  localStorage.removeItem(STORAGE_KEY);
}
