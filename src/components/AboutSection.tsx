import { ForWhomSection } from "./ForWhomSection";
// src/components/AboutSection.tsx
export function AboutSection() {
  return (
    <>
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 items-center gap-10 lg:gap-16">
  <section className="bg-white min-h-[calc(100vh-80px)] flex items-center">
    <div className="max-w-5xl mx-auto w-full px-6 md:px-8 py-12 md:py-16 grid md:grid-cols-[600px_1fr] items-center gap-10 lg:gap-16">
      <div className="order-1 max-w-[600px] flex flex-col justify-center items-center">
        <h2 className="text-[#6B8F2A] text-5xl md:text-6xl font-bold tracking-tight mb-8">О проекте</h2>
        <div className="space-y-6 text-neutral-700 leading-relaxed text-xl md:text-2xl text-center">
          <p>Мы помогаем турагентам продавать проще: даём готовые структурированные материалы — от обзоров и чек-листов до роликов и скриптов.<br />
          Обновления еженедельно. 130+ отелей в базе. Единый визуальный стиль. Доступ 24/7.</p>
        </div>
      </div>
      <div className="order-2 flex justify-center md:justify-end items-center h-full">
        <img
          src="/image_2025-08-23_17-46-34.png"
          alt="О проекте"
          className="w-full max-w-md h-64 md:h-80 lg:h-96 object-cover rounded-2xl shadow-md"
          loading="lazy"
        />
      </div>
    </div>
  </section>
          </div>
        </div>
      </section>
      <ForWhomSection />
    </>
  );
}
