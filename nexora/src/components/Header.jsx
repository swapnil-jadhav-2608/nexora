import React, { useState } from 'react';

const Header = ({ onDropdownChange }) => {
  const [selectedOption, setSelectedOption] = useState('Martech');

  const handleDropdownChange = (e) => {
    const value = e.target.value;
    setSelectedOption(value);
    onDropdownChange(value);
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="title">Nexora</h1>
        <p className="tagline">Insights beyond numbers</p>
      </div>
      <div className="header-right">
        <select 
          className="dropdown" 
          value={selectedOption} 
          onChange={handleDropdownChange}
        >
          <option value="Martech">Martech</option>
          <option value="Market">Market</option>
        </select>
      </div>
    </header>
  );
};

export default Header;