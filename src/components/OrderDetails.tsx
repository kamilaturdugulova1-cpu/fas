import type { OrderedProduct } from '../types';

interface Props {
    order: OrderedProduct[];
    onRemove: (name: string) => void;
}

const OrderDetails = ({ order, onRemove }: Props) => {
    const totalPrice = order.reduce((acc, { price, count }) => acc + price * count, 0);

    return (
        <div className="order-section">
            <h2>Order Details:</h2>
            {order.length === 0 ? (
                <p>Order is empty! Please add some items!</p>
            ) : (
                <div className="order-list">
                    {order.map(({ name, count, price }) => (
                        <div key={name} className="order-item">
                            <span className="item-name">{name}</span>
                            <span>x {count}</span>
                            <span className="item-price">{price * count} KGS</span>
                            <button
                                className="delete-btn"
                                onClick={() => onRemove(name)}
                            >
                                X
                            </button>
                        </div>
                    ))}
                    <div className="total-price">Total price: {totalPrice} som</div>
                </div>
            )}
        </div>
    );
};

export default OrderDetails;