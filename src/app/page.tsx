import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const heroes = await prisma.hero.findMany({ where: { isActive: true } });
  const sections = await prisma.section.findMany({ where: { isActive: true } });

  // Simplified Analytics increment (in a real app, this might be handled via a tracking pixel or middleware)
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const analytics = await prisma.analytics.findFirst({
      where: { page: "/", date: today },
    });

    if (analytics) {
      await prisma.analytics.update({
        where: { id: analytics.id },
        data: { views: analytics.views + 1 },
      });
    } else {
      await prisma.analytics.create({
        data: { page: "/", views: 1, date: today },
      });
    }
  } catch (e) {
    console.error("Analytics error", e);
  }

  const hero = heroes[0]; // Display the first active hero

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Hero Section */}
      {hero ? (
        <div className="w-full relative h-[600px] flex items-center justify-center bg-black overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: `url(${hero.image})` }}
          />
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-widest mb-4">
              {hero.title}
            </h1>
            <p className="text-lg md:text-xl mb-8 tracking-wide">
              {hero.subtitle}
            </p>
            <Link
              href={hero.ctaLink}
              className="bg-white text-black px-8 py-3 uppercase tracking-widest font-semibold hover:bg-gray-200 transition-colors"
            >
              {hero.ctaText}
            </Link>
          </div>
        </div>
      ) : (
        <div className="w-full h-96 flex flex-col items-center justify-center bg-gray-200">
          <h1 className="text-4xl font-bold mb-4">Welcome to Snitch Clone</h1>
          <p className="text-lg">Premium Men's Fashion</p>
        </div>
      )}

      {/* Sections */}
      <div className="w-full max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold uppercase tracking-widest text-center mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={section.link}
              className="group relative h-[400px] overflow-hidden bg-gray-200 block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${section.image})` }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 transition-opacity group-hover:bg-opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white uppercase tracking-widest">
                  {section.title}
                </h3>
              </div>
            </Link>
          ))}
          {sections.length === 0 && (
             <div className="col-span-full text-center text-gray-500 py-10">
                No sections available yet.
             </div>
          )}
        </div>
      </div>
    </main>
  );
}