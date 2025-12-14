import React from 'react';
import { Calendar, User, ArrowRight, BookOpen, Heart, Activity } from 'lucide-react';

const HeaderFood = () => (
    <div className="absolute inset-0 bg-[#81C784] flex items-center justify-center overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-white/20 rounded-bl-[100px]"></div>
        <div className="text-white/30 transform rotate-12 scale-150"><Heart size={120} fill="currentColor" /></div>
    </div>
);

const HeaderSleep = () => (
    <div className="absolute inset-0 bg-[#7986CB] flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
         <div className="text-white/30"><div className="w-40 h-40 bg-white/20 rounded-full blur-xl"></div></div>
    </div>
);

const HeaderWalk = () => (
    <div className="absolute inset-0 bg-[#FF8A65] flex items-center justify-center overflow-hidden">
        <div className="absolute left-0 bottom-0 w-full h-1/2 bg-white/10 skew-y-6"></div>
        <div className="text-white/30 transform -rotate-6"><Activity size={120} /></div>
    </div>
);

const ARTICLES = [
  {
    id: 1,
    title: "地中海饮食对大脑的保护作用",
    excerpt: "最新的研究表明，富含橄榄油、鱼类和坚果的饮食结构可以显著降低阿尔茨海默病的风险。",
    date: "2023年10月15日",
    author: "李医生",
    header: HeaderFood,
    category: "营养膳食",
    color: "text-green-600",
    bg: "bg-green-100"
  },
  {
    id: 2,
    title: "为什么睡眠是清除大脑垃圾的关键",
    excerpt: "了解大脑的'淋巴系统'如何在深度睡眠中工作，清除导致记忆力衰退的毒素。",
    date: "2023年10月10日",
    author: "睡眠专家组",
    header: HeaderSleep,
    category: "生活习惯",
    color: "text-indigo-600",
    bg: "bg-indigo-100"
  },
  {
    id: 3,
    title: "每日步行30分钟的认知益处",
    excerpt: "有氧运动不仅强健心脏，更能促进海马体神经元再生，提升记忆力。",
    date: "2023年10月05日",
    author: "王教练",
    header: HeaderWalk,
    category: "运动健康",
    color: "text-orange-600",
    bg: "bg-orange-100"
  }
];

const Blog: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 pb-24 font-sans">
      <div className="text-center mb-16">
        <div className="inline-block p-4 rounded-full bg-purple-100 text-[#7B1FA2] mb-4">
            <BookOpen size={40} />
        </div>
        <h2 className="text-4xl font-bold text-[#5D4037] mb-4">大脑健康科普</h2>
        <p className="text-xl text-gray-500">
          了解最新的脑科学资讯，掌握科学的养生方法
        </p>
      </div>

      <div className="space-y-8">
        {ARTICLES.map((article) => (
          <article 
            key={article.id}
            className="bg-white rounded-[2rem] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row border border-gray-100 group cursor-pointer hover:-translate-y-1"
          >
            {/* Geometric Header Section */}
            <div className="md:w-1/3 h-48 md:h-auto relative">
               <article.header />
               <div className={`absolute top-4 left-4 ${article.bg} px-3 py-1 rounded-full text-xs font-bold ${article.color} shadow-sm uppercase tracking-wider`}>
                 {article.category}
               </div>
            </div>

            {/* Text Content */}
            <div className="p-8 md:w-2/3 flex flex-col justify-center">
               <div className="flex items-center gap-4 text-sm text-gray-400 mb-3 font-medium">
                 <div className="flex items-center gap-1"><Calendar size={14} /> {article.date}</div>
                 <div className="flex items-center gap-1"><User size={14} /> {article.author}</div>
               </div>
               
               <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-[#7B1FA2] transition-colors leading-tight">
                 {article.title}
               </h3>
               
               <p className="text-gray-500 mb-6 leading-relaxed flex-1">
                 {article.excerpt}
               </p>

               <div className="flex items-center text-[#7B1FA2] font-bold group-hover:translate-x-2 transition-transform self-start">
                 阅读全文 <ArrowRight size={20} className="ml-2" />
               </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
         <button className="bg-white hover:bg-gray-50 text-gray-500 font-bold py-3 px-8 rounded-full transition-colors border-2 border-gray-200">
            加载更多文章
         </button>
      </div>
    </div>
  );
};

export default Blog;