// @ts-ignore;
import React, { useState, useEffect, useRef } from 'react';

export default function SectionIndicator() {
  const [activeSection, setActiveSection] = useState('hero');
  const observerRef = useRef(null);
  const sections = [{
    id: 'hero',
    title: '首页',
    number: '01'
  }, {
    id: 'features',
    title: '功能特性',
    number: '02'
  }, {
    id: 'clients',
    title: '客户案例',
    number: '03'
  }, {
    id: 'cta',
    title: '立即开始',
    number: '04'
  }];
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px 0px 0px 0px',
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
    };
    let lastActiveSection = 'hero';
    const handleIntersect = entries => {
      let maxIntersectionRatio = 0;
      let newActiveSection = lastActiveSection;
      entries.forEach(entry => {
        if (entry.intersectionRatio > maxIntersectionRatio) {
          maxIntersectionRatio = entry.intersectionRatio;
          newActiveSection = entry.target.id.replace('-section', '');
        }
      });
      if (newActiveSection !== lastActiveSection) {
        setActiveSection(newActiveSection);
        lastActiveSection = newActiveSection;
      }
    };
    observerRef.current = new IntersectionObserver(handleIntersect, options);
    // 观察所有章节元素
    const timeoutId = setTimeout(() => {
      sections.forEach(section => {
        const element = document.getElementById(`${section.id}-section`);
        if (element) {
          observerRef.current.observe(element);
        }
      });
    }, 100);
    return () => {
      clearTimeout(timeoutId);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  useEffect(() => {
    // 添加滚动监听作为备用方案
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      const sectionsElements = sections.map(section => ({
        id: section.id,
        element: document.getElementById(`${section.id}-section`)
      })).filter(item => item.element);
      let closestSection = 'hero';
      let minDistance = Infinity;
      sectionsElements.forEach(({
        id,
        element
      }) => {
        const distance = Math.abs(element.offsetTop - scrollPosition);
        if (distance < minDistance) {
          minDistance = distance;
          closestSection = id;
        }
      });
      setActiveSection(closestSection);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 初始化
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = sectionId => {
    const element = document.getElementById(`${sectionId}-section`);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  return <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 opacity-100">
      <div className="bg-gradient-to-b from-purple-900/80 to-blue-900/80 backdrop-blur-md border border-purple-500/30 rounded-2xl p-4 shadow-2xl shadow-purple-500/20">
        <div className="space-y-3">
          {sections.map(section => <div key={section.id} className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-300 ${activeSection === section.id ? 'bg-gradient-to-r from-purple-600/50 to-blue-600/50 border border-purple-500/50 scale-105' : 'hover:bg-purple-800/30 hover:scale-105'}`} onClick={() => scrollToSection(section.id)}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${activeSection === section.id ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg' : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'}`}>
                {section.number}
              </div>
              <span className={`text-sm font-medium transition-all duration-300 ${activeSection === section.id ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'}`}>
                {section.title}
              </span>
            </div>)}
        </div>
        
        {/* 连接线 */}
        <div className="absolute left-4 top-12 bottom-12 w-0.5 bg-gradient-to-b from-purple-500/30 to-blue-500/30 -z-10"></div>
      </div>
    </div>;
}