'use client';

import CalendarPanel from '@/app/components/CalendarPanel';
import { ClockCard } from '@/app/components/ClockCard';
import WeatherCard from '@/app/components/WeatherCard';

export default function HomePage() {
  return (
    <main className="w-screen h-screen bg-black text-white overflow-hidden md:flex md:items-center md:justify-center">
      {/* MOBILE */}
      <div className="h-full w-full p-2 grid grid-rows-[auto_1fr_auto] gap-2 md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <div className="border border-neutral-700 rounded-lg bg-neutral-900/20 px-2 py-1 flex items-start">
            <div className="text-3xl font-bold leading-none">
              <ClockCard />
            </div>
          </div>

          <div className="border border-neutral-700 rounded-lg bg-neutral-900/20 p-2 overflow-hidden">
            <WeatherCard />
          </div>
        </div>

        <div className="border border-neutral-700 rounded-lg bg-neutral-900/20 overflow-hidden">
          <CalendarPanel />
        </div>

        <img
          src="/132%20S%20Water%20St%20Screen_2.png"
          alt="132 S Water St building"
          className="h-[28vh] w-full border border-neutral-700 rounded-lg bg-neutral-900/20 object-contain"
        />
      </div>

      {/* DESKTOP */}
      <div
        className="
          hidden md:flex h-full w-full md:w-2/3 md:max-w-5xl
          flex-col border border-neutral-800 rounded-lg shadow-lg overflow-hidden
        "
      >
        {/* CLOCK */}
        <div className="flex-[2] border-b border-neutral-800 p-3 md:p-4 flex items-center justify-center">
          <div className="h-full w-full md:w-[90%] border border-neutral-700 rounded-lg bg-neutral-900/20 flex items-center justify-center">
            <div className="text-5xl lg:text-6xl font-bold">
              <ClockCard />
            </div>
          </div>
        </div>

        {/* CALENDAR */}
        <div className="flex-[3] border-b border-neutral-800 p-3 md:p-4 lg:p-6">
          <div className="h-full w-full border border-neutral-700 rounded-lg bg-neutral-900/20 overflow-hidden">
            <CalendarPanel />
          </div>
        </div>

        {/* WEATHER */}
        <div className="flex-[2] border-b border-neutral-800 p-3 md:p-4 lg:p-6">
          <div className="h-full w-full border border-neutral-700 rounded-lg bg-neutral-900/20 p-3 md:p-4 overflow-hidden">
            <WeatherCard />
          </div>
        </div>

        {/* MAP */}
        <div className="flex-[5] p-3 md:p-4 lg:p-6">
          <img
            src="/thumbnail_Floor%20Plan%20Directory_1.png"
            alt="132 S Water St building"
            className="h-full w-full border border-neutral-700 rounded-lg bg-neutral-900/20 object-contain"
          />
        </div>
      </div>
    </main>
  );
}
