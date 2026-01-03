
export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}

export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export enum FlowerCategory {
  ORCHID = 'Orkide',
  BOUQUET = 'Buket',
  SUCCULENT = 'Sukulent & İç Mekan',
  ROSE = 'Güller',
  SPECIAL = 'Özel Gün'
}
