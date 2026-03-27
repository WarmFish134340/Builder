// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input, Label, useToast } from '@/components/ui';
// @ts-ignore;
import { Mail, Lock, Eye, EyeOff, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

export default function SignupPage(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const validatePassword = password => {
    if (password.length < 8) return '密码至少需要8个字符';
    if (!/[A-Z]/.test(password)) return '密码必须包含大写字母';
    if (!/[a-z]/.test(password)) return '密码必须包含小写字母';
    if (!/[0-9]/.test(password)) return '密码必须包含数字';
    if (!/[^A-Za-z0-9]/.test(password)) return '密码必须包含特殊字符';
    return null;
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = '邮箱不能为空';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      newErrors.password = passwordError;
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '密码确认不匹配';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // 清除当前字段的错误
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      // 模拟注册过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: '注册成功',
        description: '欢迎加入CloudBase社区！',
        variant: 'default'
      });
      // 注册成功后跳转到首页或仪表板
      setTimeout(() => {
        $w.utils.redirectTo({
          pageId: 'cloudbase',
          params: {}
        });
      }, 1500);
    } catch (error) {
      toast({
        title: '注册失败',
        description: error.message || '请稍后重试',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };
  const getPasswordStrength = password => {
    if (!password) return {
      strength: 0,
      color: 'gray',
      label: '弱'
    };
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (strength >= 75) return {
      strength,
      color: 'green',
      label: '强'
    };
    if (strength >= 50) return {
      strength,
      color: 'blue',
      label: '中'
    };
    return {
      strength,
      color: 'red',
      label: '弱'
    };
  };
  const passwordStrength = getPasswordStrength(formData.password);
  return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white">
      {/* 背景装饰元素 */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-40 right-32 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-40 left-32 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl animate-pulse delay-1500"></div>
      <div className="absolute bottom-20 right-20 w-20 h-20 bg-purple-400/15 rounded-full blur-xl animate-pulse delay-2000"></div>
      
      <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
        {/* 返回按钮 */}
        <Button variant="ghost" className="absolute top-6 left-6 text-gray-300 hover:text-white transition-colors" onClick={() => $w.utils.navigateBack()}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          返回首页
        </Button>
        
        <div className="w-full max-w-md mx-auto">
          {/* 注册卡片 */}
          <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 backdrop-blur-md border border-purple-500/30 rounded-3xl p-8 shadow-2xl shadow-purple-500/20">
            {/* 标题 */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
                创建账户
              </h1>
              <p className="text-gray-300">加入CloudBase开发者社区</p>
            </div>
            
            {/* 表单 */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 邮箱输入 */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  邮箱地址
                </Label>
                <div className="relative">
                  <Input id="email" type="email" placeholder="请输入您的邮箱" value={formData.email} onChange={e => handleInputChange('email', e.target.value)} className={`bg-gray-800/50 border ${errors.email ? 'border-red-500' : 'border-purple-500/30'} text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200`} />
                  {formData.email && !errors.email && validateEmail(formData.email) && <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />}
                  {errors.email && <XCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-400" />}
                </div>
                {errors.email && <p className="text-red-400 text-sm flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {errors.email}
                  </p>}
              </div>
              
              {/* 密码输入 */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-300 flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  密码
                </Label>
                <div className="relative">
                  <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="请输入密码" value={formData.password} onChange={e => handleInputChange('password', e.target.value)} className={`bg-gray-800/50 border ${errors.password ? 'border-red-500' : 'border-purple-500/30'} text-white placeholder-gray-400 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200`} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {formData.password && <div className="mt-2">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>密码强度: <span className={`text-${passwordStrength.color}-400`}>{passwordStrength.label}</span></span>
                      <span>{passwordStrength.strength}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                      <div className={`bg-${passwordStrength.color}-500 h-2 rounded-full transition-all duration-300`} style={{
                    width: `${passwordStrength.strength}%`
                  }}></div>
                    </div>
                  </div>}
                {errors.password && <p className="text-red-400 text-sm flex items-center mt-2">
                    <XCircle className="w-4 h-4 mr-1" />
                    {errors.password}
                  </p>}
              </div>
              
              {/* 确认密码 */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-300 flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  确认密码
                </Label>
                <div className="relative">
                  <Input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="请再次输入密码" value={formData.confirmPassword} onChange={e => handleInputChange('confirmPassword', e.target.value)} className={`bg-gray-800/50 border ${errors.confirmPassword ? 'border-red-500' : 'border-purple-500/30'} text-white placeholder-gray-400 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200`} />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                  {formData.confirmPassword && formData.password === formData.confirmPassword && !errors.confirmPassword && <CheckCircle className="absolute right-10 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />}
                  {errors.confirmPassword && <XCircle className="absolute right-10 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-400" />}
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-sm flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {errors.confirmPassword}
                  </p>}
              </div>
              
              {/* 注册按钮 */}
              <Button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-xl text-lg font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? '注册中...' : '创建账户'}
              </Button>
            </form>
            
            {/* 底部链接 */}
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                已有账户？{' '}
                <button type="button" className="text-purple-400 hover:text-purple-300 underline transition-colors" onClick={() => {
                // 这里可以添加登录页面跳转
                toast({
                  title: '功能提示',
                  description: '登录功能即将上线',
                  variant: 'default'
                });
              }}>
                  立即登录
                </button>
              </p>
            </div>
          </div>
          
          {/* 服务条款 */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              注册即表示您同意我们的{' '}
              <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                服务条款
              </button>{' '}
              和{' '}
              <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                隐私政策
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>;
}