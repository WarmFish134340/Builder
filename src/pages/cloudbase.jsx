// @ts-ignore;
import React, { useEffect, useRef } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Cloud, Database, Server, Zap, Shield, Globe, Play, Star, Users, Code2, Rocket, ArrowRight } from 'lucide-react';

import ParticleBackground from '@/components/ParticleBackground';
import FeatureCard from '@/components/FeatureCard';
import StatCard from '@/components/StatCard';
import SectionIndicator from '@/components/SectionIndicator';
export default function CloudBaseLanding(props) {
  const {
    $w
  } = props;
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, {
      threshold: 0.1
    });
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const features = [{
    icon: <Cloud className="w-8 h-8 text-white" />,
    title: "云原生架构",
    description: "基于云原生技术构建，自动扩缩容，高可用性保障，支持千万级并发",
    delay: 100,
    position: 'left'
  }, {
    icon: <Database className="w-8 h-8 text-white" />,
    title: "全托管数据库",
    description: "无需运维的数据库服务，自动备份和故障恢复，99.99%可用性保证",
    delay: 200,
    position: 'right'
  }, {
    icon: <Server className="w-8 h-8 text-white" />,
    title: "Serverless 函数",
    description: "按需执行的云函数，毫秒级冷启动，支持多种编程语言",
    delay: 300,
    position: 'left'
  }, {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "极速部署",
    description: "一键部署，全球CDN加速，毫秒级响应，支持自动CI/CD",
    delay: 400,
    position: 'right'
  }, {
    icon: <Shield className="w-8 h-8 text-white" />,
    title: "企业级安全",
    description: "多重安全防护，数据加密传输存储，SOC2合规认证",
    delay: 500,
    position: 'left'
  }, {
    icon: <Globe className="w-8 h-8 text-white" />,
    title: "全球节点",
    description: "全球多地域部署，智能路由，低延迟访问，支持异地容灾",
    delay: 600,
    position: 'right'
  }];
  const stats = [{
    title: "日均请求量",
    value: 50000000,
    suffix: "+",
    delay: 100
  }, {
    title: "活跃开发者",
    value: 100000,
    suffix: "+",
    delay: 300
  }, {
    title: "全球可用区",
    value: 25,
    suffix: "+",
    delay: 500
  }, {
    title: "服务可用性",
    value: 9999,
    suffix: "%",
    delay: 700
  }];
  const clients = [{
    name: "腾讯会议",
    logo: "📹",
    description: "亿级用户实时协作平台",
    position: 'left'
  }, {
    name: "微信小程序",
    logo: "💬",
    description: "千万级日活小程序生态",
    position: 'right'
  }, {
    name: "王者荣耀",
    logo: "🎮",
    description: "亿级玩家游戏服务平台",
    position: 'left'
  }, {
    name: "京东零售",
    logo: "🛒",
    description: "万亿级电商交易平台",
    position: 'right'
  }];
  return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white overflow-hidden">
      <ParticleBackground />
      <SectionIndicator />
      
      {/* Hero Section - 保持居中但增强视觉层次 */}
      <section id="hero-section" ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-6xl mx-auto z-10">
          <div className="mb-12 animate-on-scroll opacity-0 translate-y-10">
            <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/50 rounded-full px-6 py-3 mb-8">
              <Star className="w-5 h-5 text-purple-300" />
              <span className="text-lg text-purple-200 font-medium">AI时代首选云开发平台</span>
              <ArrowRight className="w-4 h-4 text-purple-300 ml-2" />
            </div>
            
            <h1 className="text-7xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 mb-8 leading-tight">
              CloudBase
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 mb-10 leading-relaxed max-w-4xl mx-auto">
              下一代云原生应用开发平台
              <br className="hidden md:block" />
              <span className="text-cyan-300 font-semibold">让开发更简单</span>，<span className="text-purple-300 font-semibold">让创新更快速</span>
            </p>
          </div>
          
          <div className="animate-on-scroll opacity-0 translate-y-10 space-x-6 mb-16">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-7 text-xl rounded-full shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105" onClick={() => $w.utils.navigateTo({
            pageId: 'signup',
            params: {}
          })}>
              <Rocket className="w-6 h-6 mr-3" />
              立即开始
            </Button>
            <Button variant="outline" className="border-purple-500 text-purple-300 hover:bg-purple-500/20 px-10 py-7 text-xl rounded-full border-2" onClick={() => window.open('https://cloudbase.net', '_blank')}>
              <Play className="w-6 h-6 mr-3" />
              观看演示
            </Button>
          </div>

          {/* 数据统计网格布局 */}
          <div className="animate-on-scroll opacity-0 translate-y-10 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => <div key={index} className={index % 2 === 0 ? 'transform translate-x-4' : 'transform -translate-x-4'}>
                <StatCard {...stat} />
              </div>)}
          </div>
        </div>

        {/* 增强的浮动元素 */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-32 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl animate-pulse delay-1500"></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-purple-400/15 rounded-full blur-xl animate-pulse delay-2000"></div>
      </section>

      {/* Features Section - 左右交替布局 */}
      <section id="features-section" ref={featuresRef} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              强大功能特性
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              全面覆盖现代应用开发需求，从数据库到部署，一站式解决方案
            </p>
          </div>

          <div className="space-y-16">
            {features.map((feature, index) => <div key={index} className={`flex flex-col ${feature.position === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 animate-on-scroll opacity-0 translate-y-10`}>
                <div className="flex-1">
                  <div className={`p-6 bg-gradient-to-br from-purple-900/60 to-blue-900/60 border border-purple-500/40 rounded-3xl backdrop-blur-sm shadow-2xl shadow-purple-500/20 ${feature.position === 'right' ? 'rotate-2' : '-rotate-2'} hover:scale-105 transition-all duration-500`}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white drop-shadow-sm">{feature.title}</h3>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <div className={`text-8xl opacity-20 ${feature.position === 'right' ? 'text-blue-400' : 'text-purple-400'} mb-6`}>
                    {index + 1}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-sm">{feature.title}</h3>
                  <p className="text-xl text-gray-200 leading-relaxed">{feature.description}</p>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Clients Section - 增强的网格布局 */}
      <section id="clients-section" className="py-24 px-6 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              信任我们的客户
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              众多知名企业选择CloudBase构建关键业务系统
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {clients.map((client, index) => <div key={index} className={`animate-on-scroll opacity-0 translate-y-10 ${client.position === 'right' ? 'lg:translate-x-8' : 'lg:-translate-x-8'}`}>
                <Card className="bg-gradient-to-br from-purple-900/60 to-blue-900/60 border border-purple-500/40 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{client.logo}</div>
                      <CardTitle className="text-white text-2xl drop-shadow-sm">{client.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200 text-lg">{client.description}</p>
                    <div className="mt-4 flex items-center space-x-2 text-purple-300">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">成功案例</span>
                    </div>
                  </CardContent>
                </Card>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section - 增强的召唤区域 */}
      <section id="cta-section" className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              准备好开始了么？
            </h2>
            <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
              加入数十万开发者的行列，体验云原生开发的极致效率
            </p>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-12 py-8 text-xl rounded-full shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105" onClick={() => $w.utils.navigateTo({
            pageId: 'signup',
            params: {}
          })}>
              <Code2 className="w-6 h-6 mr-3" />
              免费注册试用
            </Button>
            <div className="mt-8 text-lg text-gray-400 flex items-center justify-center space-x-2">
              <Users className="w-5 h-5" />
              <span>已有 100,000+ 开发者在使用</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease-out;
        }
      `}</style>
    </div>;
}