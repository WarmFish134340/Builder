// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

export default function StatCard({
  title,
  value,
  suffix,
  delay
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = value / 50;
      let current = 0;
      const counter = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(counter);
        } else {
          setCount(Math.floor(current));
        }
      }, 20);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return <Card className="bg-gradient-to-br from-purple-900/60 to-blue-900/60 border border-purple-500/40 backdrop-blur-sm shadow-lg shadow-purple-500/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-gray-200 text-sm font-medium tracking-wide">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-3xl font-bold text-white drop-shadow-md">
          {count.toLocaleString()}{suffix}
        </div>
      </CardContent>
    </Card>;
}