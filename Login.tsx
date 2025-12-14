import React, { useState } from 'react';
import Button from '../components/Button';
import { Screen } from '../types';
import { Brain, User, Lock, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
  onNavigate: (screen: Screen) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onNavigate }) => {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#F5F7FA] px-4 py-12 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        {/* Header Section */}
        <div className={`py-10 px-8 text-center text-white transition-colors duration-500 ${isRegistering ? 'bg-[#F57C00]' : 'bg-[#7B1FA2]'}`}>
           <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border-2 border-white/30">
             <Brain size={40} strokeWidth={2.5} />
           </div>
           <h2 className="text-3xl font-bold mb-1 tracking-wide">{isRegistering ? '创建新账号' : '欢迎回来'}</h2>
           <p className="text-white/80 text-sm">{isRegistering ? '加入智慧生活，开启脑力之旅' : '登录您的智慧生活账号'}</p>
        </div>

        {/* Form Section */}
        <div className="p-8 md:p-10 space-y-6">
           
           {/* Phone Input */}
           <div>
             <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">手机号</label>
             <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#7B1FA2] transition-colors">
                  <Phone size={20} />
                </div>
                <input 
                  type="tel" 
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#7B1FA2] focus:ring-4 focus:ring-purple-100 outline-none transition-all font-bold text-gray-700"
                  placeholder="请输入手机号"
                />
             </div>
           </div>

           {/* Verify Code (Register Only) */}
           {isRegistering && (
             <div className="animate-fade-in-up">
               <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">验证码</label>
               <div className="flex gap-3">
                  <div className="relative group flex-1">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <ShieldCheck size={20} />
                      </div>
                      <input 
                        type="text" 
                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#F57C00] outline-none transition-all font-bold text-gray-700"
                        placeholder="6位数字"
                      />
                  </div>
                  <button className="bg-orange-100 text-[#E65100] font-bold px-4 rounded-xl hover:bg-orange-200 transition-colors text-sm whitespace-nowrap">
                    获取验证码
                  </button>
               </div>
             </div>
           )}

           {/* Password Input */}
           <div>
             <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">密码</label>
             <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#7B1FA2] transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type="password" 
                  className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white outline-none transition-all font-bold text-gray-700 ${isRegistering ? 'focus:border-[#F57C00] focus:ring-orange-100' : 'focus:border-[#7B1FA2] focus:ring-purple-100'}`}
                  placeholder="请输入密码"
                />
             </div>
           </div>

            {/* Confirm Password (Register Only) */}
            {isRegistering && (
             <div className="animate-fade-in-up">
               <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">确认密码</label>
               <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <Lock size={20} />
                  </div>
                  <input 
                    type="password" 
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#F57C00] outline-none transition-all font-bold text-gray-700"
                    placeholder="请再次输入密码"
                  />
               </div>
             </div>
           )}

           <Button 
             fullWidth 
             size="lg" 
             onClick={onLoginSuccess}
             className={`mt-4 py-4 rounded-xl text-lg shadow-lg ${isRegistering ? 'bg-[#F57C00] hover:bg-[#E65100] border-[#E65100]' : 'bg-[#7B1FA2] hover:bg-[#6A1B9A] border-[#4A148C]'}`}
           >
             {isRegistering ? '立即注册' : '立即登录'}
           </Button>

           <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-100 mt-6">
             {!isRegistering && <button className="text-gray-400 hover:text-gray-600 font-medium">忘记密码?</button>}
             <button 
                onClick={() => setIsRegistering(!isRegistering)}
                className={`flex items-center gap-1 font-bold hover:underline ml-auto ${isRegistering ? 'text-[#F57C00]' : 'text-[#7B1FA2]'}`}
             >
                {isRegistering ? '已有账号？去登录' : '没有账号？去注册'} <ArrowRight size={16} />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;