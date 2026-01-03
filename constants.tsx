
import React from 'react';
import { Product, Review, FlowerCategory } from './types';

export const SHOP_INFO = {
  name: 'Nilüfer Çiçekçilik',
  address: 'Atatürk Cad, Orhanbey, 2. İmarat Sk. No:1, 16010 Osmangazi/Bursa',
  phone: '(0224) 224 43 27',
  closingTime: '21:00',
  googleRating: 4.3,
  reviewCount: 6,
  mapLink: 'https://www.google.com/maps/dir//Nilüfer+Çiçekçilik+Atatürk+Cad,+Orhanbey,+2.+İmaret+Sk.+No:1,+16010+Osmangazi/Bursa'
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Asil Beyaz Orkide',
    category: FlowerCategory.ORCHID,
    price: '',
    image: '/flowers/white_orchid.png',
    description: 'Zarafetin en saf hali. İki dallı premium beyaz orkide aranjmanı.'
  },
  {
    id: 2,
    name: 'Asil Mor Orkide',
    category: FlowerCategory.ORCHID,
    price: '',
    image: '/flowers/purple_orchid.png',
    description: 'Asaletin rengiyle büyüleyen, canlı ve dayanıklı mor orkide.'
  },
  {
    id: 3,
    name: 'Mistik Mavi Orkide',
    category: FlowerCategory.ORCHID,
    price: '',
    image: '/flowers/blue_orchid.png',
    description: 'Nadir bulunan tonlarda, özel tasarım mavi orkide serisi.'
  },
  {
    id: 4,
    name: 'Mini Orkide Bahçesi',
    category: FlowerCategory.ORCHID,
    price: '',
    image: '/flowers/mini_orchid.png',
    description: 'Şık saksısında sunulan, masalar için ideal mini orkide tasarımı.'
  },
  {
    id: 5,
    name: 'Kraliyet Kırmızı Gülleri',
    category: FlowerCategory.ROSE,
    price: '',
    image: '/flowers/red_roses.png',
    description: 'Aşkın ve tutkunun en taze ifadesi, özel tasarım gül buketi.'
  },
  {
    id: 6,
    name: 'Bahar Esintisi Buketi',
    category: FlowerCategory.BOUQUET,
    price: '',
    image: '/flowers/spring_bouquet.png',
    description: 'Mevsimin en canlı renklerini barındıran enerjik bir karma.'
  },
  {
    id: 7,
    name: 'Lüks Vazo Aranjmanı',
    category: FlowerCategory.SPECIAL,
    price: '',
    image: '/flowers/vase_arrangement.png',
    description: 'Şık cam vazoda sunulan estetik bir tasarım.'
  },
  {
    id: 8,
    name: 'Egzotik Sukulent Dünyası',
    category: FlowerCategory.SUCCULENT,
    price: '',
    image: '/flowers/succulent_garden.png',
    description: 'Uzun ömürlü ve dekoratif, modern iç mekan bitkileri.'
  },
  {
    id: 9,
    name: 'Lila Rüya Kutusu',
    category: FlowerCategory.SPECIAL,
    price: '',
    image: '/flowers/lilac_box.png',
    description: 'Özel tasarım kutusunda pastel tonların büyüleyici uyumu.'
  }
];

export const REVIEWS: Review[] = [
  { id: 1, user: 'Elif S.', rating: 5, comment: 'Bursa\'da gördüğüm en taze ve özenli çiçekler burada. Teşekkürler Nilüfer Çiçekçilik!', date: 'Bugün' },
  { id: 2, user: 'Caner T.', rating: 5, comment: 'Sipariş tam zamanında ve harika bir sunumla ulaştı. Kesinlikle tavsiye ederim.', date: 'Dün' },
  { id: 3, user: 'Merve A.', rating: 4, comment: 'Orkideleri muazzam, her zaman çok ilgililer.', date: '3 gün önce' }
];
