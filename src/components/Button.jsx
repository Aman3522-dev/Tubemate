import React from 'react';

const Button = ({ name }) => {
  return (
    <button className="px-4 py-1 m-1 bg-gray-100 text-sm rounded-lg hover:bg-gray-200 whitespace-nowrap font-semibold">
      {name}
    </button>
  );
};

export default Button;
