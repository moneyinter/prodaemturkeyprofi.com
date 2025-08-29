import React from 'react';

const Section5 = () => {
  return (
    <section id="inside" style={{
      background: '#fff',
      padding: '60px 0',
      textAlign: 'center',
    }}>
      <h2 style={{ fontSize: 36, marginBottom: 24 }}>Что тебя ждёт внутри проекта:</h2>
      <ul style={{ fontSize: 20, maxWidth: 600, margin: '0 auto', textAlign: 'left' }}>
        <li>Пошаговые инструкции</li>
        <li>Полезные материалы и шаблоны</li>
        <li>Доступ к сообществу</li>
        <li>Поддержка и обратная связь</li>
      </ul>
    </section>
  );
};

export default Section5;
