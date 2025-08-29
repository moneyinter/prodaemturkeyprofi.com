import React from 'react';

const Section2 = () => {
  return (
    <section id="preview" style={{
      minHeight: 400,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(90deg,#e0eafc,#cfdef3)',
      padding: 40
    }}>
      <h1 style={{ fontSize: 48, margin: 0 }}>Добро пожаловать в проект!</h1>
      <p style={{ fontSize: 22, marginTop: 20, maxWidth: 600, textAlign: 'center' }}>
        Здесь вы найдёте всё, что нужно для старта и развития. Узнайте, что вас ждёт внутри!
      </p>
    </section>
  );
};

export default Section2;
