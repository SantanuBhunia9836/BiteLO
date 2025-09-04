import React, { useState, useEffect } from 'react';
import { Container, Row, Col, InputGroup, Form } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import CategoryFilter from '../components/CategoryFilter';
import { getFoodItemsByCategory, getAllFoodItems } from '../services/foodData';

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [searchTerm, setSearchTerm] = useState('');
  const [foodItems, setFoodItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFoodItems(getAllFoodItems());
    } else {
      setFoodItems(getFoodItemsByCategory(activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredItems(foodItems);
    } else {
      const filtered = foodItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [searchTerm, foodItems]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSearchParams({ category });
  };

  return (
    <div className="menu-page py-4">
      <Container>
        <h1 className="text-center mb-4">Our Menu</h1>
        
        {/* Modern search bar */}
        <div className="search-bar mb-4">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Row>
          <Col lg={3} className="mb-4 mb-lg-0">
            <CategoryFilter 
              activeCategory={activeCategory} 
              onCategoryChange={handleCategoryChange} 
            />
          </Col>
          
          <Col lg={9}>
            {filteredItems.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-emoji-frown fs-1 text-muted"></i>
                <p className="mt-3 text-muted">No food items found. Try a different search or category.</p>
              </div>
            ) : (
              <Row xs={1} md={2} lg={3} className="g-4">
                {filteredItems.map(item => (
                  <Col key={item.id}>
                    <FoodCard food={item} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MenuPage; 