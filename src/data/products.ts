import type { Product } from '../types';
import PS5DigitalImage from '../assets/images/PS5Dgital.jpg';
import TheLegendOfZeldaImage from '../assets/images/the-legend-of-zelda.jpg';
import XboxSeriesXImage from '../assets/images/XboxSeriesX.jpg';
import NSwitchImage from '../assets/images/NSwhtch.jpg';
import PSPlusImage from '../assets/images/PSPlus.jpg';
import GiftCardImage from '../assets/images/GCNintendo.jpg';
import GOWImage from '../assets/images/GOWR.jpg';
import ControlImage from '../assets/images/ControlInalámbricoDualSense.jpg';

// Usar imágenes de placeholder funcionales
export const products: Product[] = [
  {
    id: 1,
    name: 'PlayStation 5 Digital Edition',
    category: 'Consolas',
    price: 499990,
    offerPrice: 449990,
    stock: 15,
    description: 'Consola de última generación con SSD ultrarrápido y gráficos impresionantes.',
    image: PS5DigitalImage,
    isOnSale: true
  },
  {
    id: 2,
    name: 'The Legend of Zelda: Tears of the Kingdom Nintendo SWITCH',
    category: 'Juegos',
    price: 69990,
    stock: 30,
    description: 'La nueva aventura de Link en el reino de Hyrule.',
    image: TheLegendOfZeldaImage,
    isOnSale: false
  },
  {
    id: 3,
    name: 'Xbox Series X',
    category: 'Consolas',
    price: 499990,
    offerPrice: 429990,
    stock: 10,
    description: 'La consola más potente de Microsoft con 12 teraflops de potencia.',
    image: XboxSeriesXImage,
    isOnSale: true
  },
  {
    id: 4,
    name: 'Nintendo Switch OLED',
    category: 'Consolas',
    price: 349990,
    stock: 20,
    description: 'Pantalla OLED de 7 pulgadas y mejor experiencia portátil.',
    image: NSwitchImage,
    isOnSale: false
  },
  {
    id: 5,
    name: 'PlayStation Plus Premium - 12 Meses',
    category: 'Suscripciones',
    price: 149990,
    stock: 50,
    description: 'Acceso a juegos clásicos y catálogo de PS4/PS5.',
    image: PSPlusImage,
    isOnSale: false
  },
  {
    id: 6,
    name: 'Gift Card Nintendo $50 USD',
    category: 'Gift Cards',
    price: 54990,
    stock: 100,
    description: 'Tarjeta de regalo para la eShop de Nintendo.',
    image: GiftCardImage,
    isOnSale: false
  },
  {
    id: 7,
    name: 'God of War Ragnarök PS5',
    category: 'Juegos',
    price: 59990,
    offerPrice: 49990,
    stock: 25,
    description: 'La épica conclusión de la saga nórdica de Kratos.',
    image: GOWImage,
    isOnSale: true
  },
  {
    id: 8,
    name: 'DualSense Wireless Controller',
    category: 'Accesorios',
    price: 79990,
    stock: 18,
    description: 'Control inalámbrico con retroalimentación háptica.',
    image: ControlImage,
    isOnSale: false
  }
];