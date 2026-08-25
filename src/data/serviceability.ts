import type { Address, Courier } from '../types';

/**
 * MOCK SERVICEABILITY CHECK
 */
export const checkServiceability = (_address: Partial<Address>): boolean => {
  return true;
};

/**
 * COURIER PARTNERS WITH DELIVERY CHARGES FOR INDIAN PINCODES
 */
export const MOCK_COURIERS: Courier[] = [
  {
    id: 'bluedart',
    name: 'BlueDart Express Air (Fastest)',
    logo: '⚡',
    estimatedDays: '1 - 2 Business Days',
    price: 149,
    badge: 'Fastest & Recommended',
    rating: 4.9,
  },
  {
    id: 'delhivery',
    name: 'Delhivery Surface Logistics',
    logo: '📦',
    estimatedDays: '3 - 4 Business Days',
    price: 79,
    badge: 'Most Popular',
    rating: 4.7,
  },
  {
    id: 'dtdc',
    name: 'DTDC Priority Air',
    logo: '🚚',
    estimatedDays: '2 - 3 Business Days',
    price: 99,
    rating: 4.6,
  },
  {
    id: 'indiapost',
    name: 'India Post Speed Post',
    logo: '📮',
    estimatedDays: '4 - 6 Business Days',
    price: 49,
    badge: 'Economy Choice',
    rating: 4.3,
  },
  {
    id: 'delhi_instant',
    name: 'Delhi NCR Same-Day Dispatch',
    logo: '🚀',
    estimatedDays: 'Same Day / 24 Hours',
    price: 199,
    badge: 'Delhi NCR Only',
    rating: 5.0,
  },
];
