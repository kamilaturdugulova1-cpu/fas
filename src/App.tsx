import { useState } from 'react';
import type { Product, OrderedProduct } from './types';
import OrderDetails from './components/OrderDetails';
import MenuList from './components/MenuList';
import './App.css';

const App = () => {
    const [order, setOrder] = useState<OrderedProduct[]>([]);

    const addItem = (product: Product) => {
        setOrder((prevOrder) => {
            const existingProduct = prevOrder.find((orderedProduct) => orderedProduct.name === product.name);

            if (existingProduct) {
                return prevOrder.map((orderedProduct) => {
                    if (orderedProduct.name === product.name) {
                        return {
                            name: orderedProduct.name,
                            price: orderedProduct.price,
                            image: orderedProduct.image,
                            count: orderedProduct.count + 1
                        };
                    }
                    return orderedProduct;
                });
            }

            const newOrderedProduct: OrderedProduct = {
                name: product.name,
                price: product.price,
                image: product.image,
                count: 1
            };

            return prevOrder.concat(newOrderedProduct);
        });
    };

    const removeItem = (name: string) => {
        setOrder((prevOrder) => {
            return prevOrder.filter((orderedProduct) => orderedProduct.name !== name);
        });
    };

    return (
        <div className="app-container">
            <OrderDetails order={order} onRemove={removeItem} />
            <MenuList onAdd={addItem} />
        </div>
    );
};

export default App;
