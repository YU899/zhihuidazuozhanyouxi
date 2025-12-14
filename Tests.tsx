import React from 'react';
import { ClipboardList, Brain, Clock, Activity, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

// CSS Pattern Components for Test Headers
const PatternBlue = () => (
  <div className="absolute inset-0 bg-[#42A5F5] overflow-hidden">
     <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
     <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/20 rounded-full"></div>
     <div className="absolute bottom-[-10px] left-10 w-24 h-24 bg-white/10 rounded-full"></div>
  </div>
);

const PatternGreen = () => (
  <div className="absolute inset-0 bg-[#66BB6A] overflow-hidden">
     <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 10px)'}}></div>
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-[20px] border-white/10 rounded-full"></div>
  </div>
);

const PatternOrange = () => (
  <div className="absolute inset-0 bg-[#FFA726] overflow-hidden">
     <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
     <div className="absolute top-10 right-10 w-16 h-16 bg-white/20 transform rotate-45"></div>
     <div className="absolute bottom-10 left-10 w-12 h-12 bg-white/20 transform rotate-12"></div>
  </div>
);

const TESTS = [
  {
    id: 1,
    title: "简易认知评估",
    subtitle: "MMSE 筛查",
    description: "这是国际通用的认知功能筛查量表，大约需要10分钟完成。",
    pattern: PatternBlue,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    icon: <ClipboardList size={32} />
  },
  {
    id: 2,
    title: "注意力深度测试",
    subtitle: "专注力评估",
    description: "评估您在干扰环境下的专注能力和持续注意力。",
    pattern: PatternGreen,
    color: "text-green-500",
    bgColor: "bg-green-50",
    icon: <Brain size={32} />
  },
  {
    id: 3,
    title: "反应速度测试",
    subtitle: "神经灵敏度",
    description: "毫秒级的反应速度测试，了解您的神经传导效率。",
    pattern: PatternOrange,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    icon: <Clock size={32} />
  }
];

const Tests: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 pb-24 font-sans">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#5D4037] mb-4">认知能力评估</h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          定期进行专业测试，有助于及早发现认知变化。所有测试均参照专业量表改编，仅供自测参考。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TESTS.map((test) => (
          <div 
            key={test.id}
            className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100"
          >
            {/* Header with CSS Pattern */}
            <div className="h-40 relative overflow-hidden">
               <test.pattern />
               
               {/* Floating Icon Badge */}
               <div className={`absolute -bottom-6 left-6 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center ${test.color} z-10`}>
                 {test.icon}
               </div>
            </div>

            {/* Content */}
            <div className="p-8 pt-10 flex-1 flex flex-col">
               <div className="mb-4">
                 <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold text-gray-800 group-hover:text-[#7B1FA2] transition-colors">{test.title}</h3>
                 </div>
                 <span className={`inline-block mt-2 px-3 py-1 ${test.bgColor} ${test.color} text-xs font-bold rounded-lg uppercase tracking-wide`}>
                   {test.subtitle}
                 </span>
               </div>
               <p className="text-gray-500 mb-8 flex-1 leading-relaxed text-sm md:text-base">
                 {test.description}
               </p>
               
               <Button variant="outline" fullWidth className="border-[#7B1FA2] text-[#7B1FA2] hover:bg-purple-50 rounded-xl group-hover:bg-[#7B1FA2] group-hover:text-white transition-all">
                 <div className="flex items-center justify-center gap-2">
                    开始测试 <ArrowRight size={18} />
                 </div>
               </Button>
            </div>
          </div>
        ))}
        
        {/* Placeholder for "Coming Soon" */}
         <div className="bg-gray-50 rounded-3xl flex flex-col items-center justify-center p-8 border-4 border-dashed border-gray-200 min-h-[400px] text-center">
            <div className="bg-gray-200 p-4 rounded-full text-gray-400 mb-4">
               <Activity size={40} />
            </div>
            <span className="text-gray-400 font-bold text-lg mb-2">更多专业测试开发中</span>
            <p className="text-gray-400 text-sm">敬请期待...</p>
         </div>
      </div>
    </div>
  );
};

export default Tests;