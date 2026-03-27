// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

export default function FeatureCard({
  icon,
  title,
  description,
  delay
}) {
  return <Card className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20" style={{
    animationDelay: `${delay}ms`
  }}>
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
            {icon}
          </div>
          <CardTitle className="text-white text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>;
}