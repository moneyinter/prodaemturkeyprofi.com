import React from 'react';

const Section1 = () => {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: '#222',
        color: '#fff',
        minHeight: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: 28,
        fontWeight: 600,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        padding: '0 40px',
      }}
    >
      <span>My Project</span>
      <nav style={{ fontSize: 18 }}>
        <a href="#preview" style={{ color: '#fff', marginRight: 24 }}>Превью</a>
        <a href="#inside" style={{ color: '#fff', marginRight: 24 }}>Что внутри</a>
        <a href="#contact" style={{ color: '#fff' }}>Контакты</a>
      </nav>
    </header>
  );
};

export default Section1;
