import type {Product} from './types'
import hamburgerImg from './assets/humburger.jpeg'
import cheeseburgerImg from './assets/cheesburger.jpeg'
import freeImg from './assets/free.jpeg'
import coffeeImg from './assets/coffee.jpeg'
import pepsiImg from './assets/pepsi.jpg'
import colaImg from './assets/cola.jpeg'

export const MENU: Product[] = [
    { name: 'Hamburger', price: 80, image: hamburgerImg },
    { name: 'Cheeseburger', price: 90, image: cheeseburgerImg },
    { name: 'Fries', price: 45, image: freeImg },
    { name: 'Pepsi', price: 70, image: pepsiImg },
    { name: 'Coffee', price: 50, image: coffeeImg },
    { name: 'Cola', price: 40, image: colaImg },
];
