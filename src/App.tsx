
import Section1 from './sections/Section1';
import Section2 from './sections/Section2';
import Section3 from './sections/Section3';
import Section4 from './sections/Section4';
import Section5 from './sections/Section5';
import Section6 from './sections/Section6';
import Section7 from './sections/Section7';
import Section8 from './sections/Section8';
import Section9 from './sections/Section9';
import Section10 from './sections/Section10';
import Section11 from './sections/Section11';

const App = () => {
  return (
    <div style={{ width: '100%' }}>
  {/* 1. Шапка */}
  <Section1 />
  {/* 2. Основное превью */}
  <Section2 />
  {/* 6. Как это работает */}
  <Section6 />
  {/* 4. Для кого этот проект? */}
  <Section4 />
  {/* 3. Что тебя ждёт внутри проекта */}
  <Section3 />
  {/* 5. Преимущества проекта */}
  <Section5 />
  {/* 7-10. Заглушки */}
  <Section7 />
  <Section8 />
  <Section9 />
  <Section10 />
  {/* 11. Контактная информация */}
  <Section11 />
    </div>
  );
};

export default App;
