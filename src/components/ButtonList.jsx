
import React from 'react';
import Button from './Button';

const ButtonList = () => {
  const categories = [
    "All", "Gaming", "Songs", "Live", "Soccer", "Cricket", "Cooking",
    "Hockey", "Valentines", "WWE", "Batter", "Mutual Funds", "Indian Cuisines", "Indian Railways"
  ];

  return (
    <div className="flex overflow-x-auto whitespace-nowrap no-scrollbar">
      {categories.map((category, index) => (
        <Button key={index} name={category} />
      ))}
    </div>
  );
};

export default ButtonList;
