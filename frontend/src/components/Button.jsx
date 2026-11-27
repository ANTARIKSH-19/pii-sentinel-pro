import React from 'react';

export default function Button({ children, onClick, className = '', type = 'button' }) {
  const base = "px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300";
  return (
    <button type={type} className={`${base} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
