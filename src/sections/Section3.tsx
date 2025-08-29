import React from 'react';

const Section3 = () => {
  return (
    <section style={{ background: '#fff', padding: '60px 0', textAlign: 'center' }}>
      <h2 style={{ fontSize: 32, marginBottom: 20 }}>Преимущества проекта</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
        <div style={{ minWidth: 200 }}>
          <b>Актуальность</b>
          <p>Только свежие и проверенные материалы</p>
        </div>
        <div style={{ minWidth: 200 }}>
          <b>Удобство</b>
          <p>Всё в одном месте, доступно 24/7</p>
        </div>
        <div style={{ minWidth: 200 }}>
          <b>Поддержка</b>
          <p>Ответы на вопросы и помощь в чате</p>
        </div>
      </div>
    </section>
  );
};

export default Section3;
