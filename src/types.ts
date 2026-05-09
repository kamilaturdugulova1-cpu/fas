export interface Product{
    name: string;
    price: number;
    image: string;
}

export interface OrderedProduct extends Product {
    count: number;
}