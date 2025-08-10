import React from 'react';
import { Nav } from 'react-bootstrap';
import { getAllCategories } from '../services/foodData';

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  const categories = getAllCategories();

  return (
    <div className="category-filter mb-4">
      <h4 className="mb-3">Categories</h4>
      <Nav className="flex-column">
        {categories.map(category => (
          <Nav.Link
            key={category.id}
            className={`category-item ${activeCategory === category.id ? 'active fw-bold' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.name}
          </Nav.Link>
        ))}
      </Nav>
    </div>
  );
};

export default CategoryFilter; 