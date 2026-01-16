
// @description Define and export application constants used for navigation and product display.
import { NavItem, Product } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: '首頁', href: '#' },
  { label: '精選好物', href: '#featured' },
  { label: '熱門分類', href: '#categories' },
  { label: '質感選集', href: '#collections' },
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: '手工拉胚系列：霧面陶瓷咖啡杯組',
    price: 880,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/ceramics/800/800',
    isHot: true,
    isNew: false
  },
  {
    id: '2',
    name: '極簡北歐風：櫸木柄靜音加濕器',
    price: 1680,
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/mist/800/800',
    isHot: false,
    isNew: true
  },
  {
    id: '3',
    name: '天然棉麻質地：日系舒眠抱枕',
    price: 520,
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/pillow/800/800',
    isHot: false,
    isNew: false
  },
  {
    id: '4',
    name: '復古黃銅系列：桌面收納圓盤',
    price: 1250,
    rating: 4.6,
    imageUrl: 'https://picsum.photos/seed/brass/800/800',
    isHot: true,
    isNew: false
  }
];
