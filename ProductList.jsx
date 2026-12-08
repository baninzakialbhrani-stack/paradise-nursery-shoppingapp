import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Plants grouped into three categories, six plants each
  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        { name: 'Snake Plant', image: 'https://picsum.photos/seed/snake-plant/300/200', description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
        { name: 'Spider Plant', image: 'https://picsum.photos/seed/spider-plant/300/200', description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
        { name: 'Peace Lily', image: 'https://picsum.photos/seed/peace-lily/300/200', description: 'Removes mold spores and purifies the air.', cost: '$18' },
        { name: 'Boston Fern', image: 'https://picsum.photos/seed/boston-fern/300/200', description: 'Adds humidity to the air and removes toxins.', cost: '$20' },
        { name: 'Rubber Plant', image: 'https://picsum.photos/seed/rubber-plant/300/200', description: 'Easy to care for and removes toxins from the air.', cost: '$17' },
        { name: 'Aloe Vera', image: 'https://picsum.photos/seed/aloe-vera/300/200', description: 'Purifies the air and has healing properties for skin.', cost: '$14' },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        { name: 'Lavender', image: 'https://picsum.photos/seed/lavender/300/200', description: 'Calming scent, used in aromatherapy.', cost: '$20' },
        { name: 'Jasmine', image: 'https://picsum.photos/seed/jasmine/300/200', description: 'Sweet fragrance that promotes relaxation.', cost: '$18' },
        { name: 'Rosemary', image: 'https://picsum.photos/seed/rosemary/300/200', description: 'Invigorating scent, often used in cooking.', cost: '$15' },
        { name: 'Mint', image: 'https://picsum.photos/seed/mint/300/200', description: 'Refreshing aroma, used in teas and cooking.', cost: '$12' },
        { name: 'Lemon Balm', image: 'https://picsum.photos/seed/lemon-balm/300/200', description: 'Citrusy scent that relieves stress.', cost: '$14' },
        { name: 'Hyacinth', image: 'https://picsum.photos/seed/hyacinth/300/200', description: 'Beautiful flowers with a sweet fragrance.', cost: '$22' },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        { name: 'ZZ Plant', image: 'https://picsum.photos/seed/zz-plant/300/200', description: 'Thrives in low light and needs little water.', cost: '$25' },
        { name: 'Pothos', image: 'https://picsum.photos/seed/pothos/300/200', description: 'Tolerates neglect and grows in many conditions.', cost: '$10' },
        { name: 'Cast Iron Plant', image: 'https://picsum.photos/seed/cast-iron-plant/300/200', description: 'Hardy plant that tolerates low light and neglect.', cost: '$20' },
        { name: 'Succulents', image: 'https://picsum.photos/seed/succulents/300/200', description: 'Drought-tolerant plants with unique shapes.', cost: '$18' },
        { name: 'Aglaonema', image: 'https://picsum.photos/seed/aglaonema/300/200', description: 'Needs very little care and adds color indoors.', cost: '$22' },
        { name: 'Jade Plant', image: 'https://picsum.photos/seed/jade-plant/300/200', description: 'Stores water in its leaves and grows slowly.', cost: '$16' },
      ],
    },
  ];

  // Total number of plants in the cart (shown on the cart icon)
  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  // Add a plant to the cart and disable its button
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart(prev => ({ ...prev, [plant.name]: true }));
  };

  // A plant counts as "added" while it is still in the cart
  const isInCart = (plantName) => cartItems.some(item => item.name === plantName);

  return (
    <div>
      {/* Navigation bar */}
      <div className="navbar">
        <div className="tag">
          <a href="/" onClick={handleHomeClick} className="luxury">
            <img src="https://picsum.photos/seed/leaf-logo/60/60" alt="Paradise Nursery logo" />
            <div>
              <h3>Paradise Nursery</h3>
              <i>Where Green Meets Serenity</i>
            </div>
          </a>
        </div>
        <div className="nav-links">
          <a href="#" onClick={handlePlantsClick}>Plants</a>
          <a href="#" onClick={handleCartClick} className="cart-link">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="40" height="40">
              <circle cx="80" cy="216" r="12" fill="#fff"></circle>
              <circle cx="184" cy="216" r="12" fill="#fff"></circle>
              <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
            <span className="cart-count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 className="plant-category">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => {
                  const added = addedToCart[plant.name] && isInCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex}>
                      <img className="product-image" src={plant.image} alt={plant.name} />
                      <div className="product-title">{plant.name}</div>
                      <div className="product-description">{plant.description}</div>
                      <div className="product-cost">{plant.cost}</div>
                      <button
                        className={added ? 'product-button added-to-cart' : 'product-button'}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
