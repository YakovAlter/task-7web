import React from 'react';
import { itemsData } from './items.data.js';
import { ItemComponent } from './item.component/item.component.js';
import './items.component.css';

export const ItemsComponent = () => {
    return (
        <div className="products-section">
            <div className="products-content">
                <div className="section-title">Featured Products</div>
                
                <div className="products-grid">
                    {itemsData.map((element, index) => (
                        <ItemComponent key={index} data={element} />
                    ))}
                </div>
            </div>
        </div>
    );
};