import React from 'react';
import './item.component.css';

export const ItemComponent = (props) => {
    const { image, title, price, salePrice, currency } = props.data;

    const getPriceLayout = () => {
        if (salePrice) {
            return (
                <div className="price-box sale-active">
                    <span className="price-current sale-color">
                        {currency}{salePrice}
                    </span>
                    <span className="price-old">
                        {currency}{price}
                    </span>
                </div>
            );
        } 
        else {
            return (
                <div className="price-box">
                    <span className="price-current">
                        {currency}{price}
                    </span>
                </div>
            );
        }
    };

    return (
        <div className="product-card">
            <div className="product-card-inner">
                
                <div className="product-image-container">
                    <img src={image} alt={title} className="product-image" />
                    
                    {salePrice && <span className="sale-ribbon-front">SALE</span>}
                    {salePrice && <span className="sale-ribbon-back"></span>}
                </div>
                
                <div className="product-details">
                    <div className="product-title">{title}</div>
                    {getPriceLayout()}
                </div>

            </div>
        </div>
    );
};