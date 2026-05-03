'use client';

import { useEffect, useState } from 'react';

export function ClockCard() {
  const [time, setTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    setTime(new Date());
    return () => clearInterval(timer);
  }, []);

  if (!mounted || !time) return null;

  return (
    <div className="flex flex-col items-center justify-center p-2 text-white">
      <p className="text-5xl font-mono tracking-tight">
        {time.toLocaleTimeString()}
      </p>
      <p className="text-lg text-gray-400 uppercase">
        {time.toLocaleDateString()}
      </p>
    </div>
  );
}
