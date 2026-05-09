import type {Product} from '../types.ts'
import {MENU} from '../menu'

interface MenuListProps {
    onAdd: (product: Product) => void,
}

const MenuList =({onAdd}:MenuListProps) => (
    <div className="menu-section">
        <h2>Add items:</h2>
        <div className="menu-grid">
            {MENU.map((product) => (
                <button key={product.name} className="menu-card" onClick={() => onAdd(product)}>
                    <img src={product.image} alt={product.name} className="menu-item-image" />
                    <div className="info">
                        <strong>{product.name}</strong>
                        <span>Price: {product.price} som</span>
                    </div>
                </button>
            ))}
        </div>
    </div>
);

export default MenuList;