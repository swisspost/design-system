export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  deliveryDate: string;
  status: string;
}

const names = [
  'Letter',
  'Parcel',
  'Stamp set',
  'Envelope',
  'Box',
  'Registered letter',
  'Express parcel',
  'Postcard',
  'Bubble wrap',
];
const categories = ['Letters', 'Parcels', 'Stamps', 'Packaging', 'Services'];
const statuses = ['Available', 'Low stock', 'Sold out'];

/**
 * Fixed data instead of random values, so the tests and screenshots are stable
 */
export const products: Product[] = Array.from({ length: 45 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    name: `${names[index % names.length]} ${id}`,
    category: categories[index % categories.length],
    price: ((index * 37) % 200) + 0.5,
    quantity: (index * 13) % 100,
    deliveryDate: `2026-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 28) + 1).padStart(2, '0')}`,
    status: statuses[index % statuses.length],
  };
});
