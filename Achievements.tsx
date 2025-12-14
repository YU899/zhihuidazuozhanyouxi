import React from 'react';
import { GameResult, GameType } from '../types';
import Button from '../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { GAMES } from '../constants';

interface AchievementsProps {
  history: GameResult[];
  onBack: () => void;
}

const Achievements: React.FC<AchievementsProps> = ({ history, onBack }) => {
  // Aggregate data for chart
  const data = GAMES.map(game => {
    const gameHistory = history.filter(h => h.gameType === game.id);
    const avgScore = gameHistory.length > 0 
        ? Math.round(gameHistory.reduce((acc, curr) => acc + curr.score, 0) / gameHistory.length) 
        : 0;
    const maxScore = gameHistory.length > 0
        ? Math.max(...gameHistory.map(h => h.score))
        : 0;
    
    return {
       name: game.title,
       avg: avgScore,
       max: maxScore,
       color: game.id === GameType.STROOP ? '#4CAF50' : game.id === GameType.N_BACK ? '#1E88E5' : '#FF8C00'
    };
  });

  const totalGames = history.length;
  const totalStars = history.reduce((acc, curr) => acc + curr.stars, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
       <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">我的成绩单</h2>

       {/* Summary Cards */}
       <div className="grid grid-cols-2 gap-4 md:gap-8 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-md border-b-4 border-orange-200 text-center">
             <div className="text-gray-500 mb-2">完成训练次数</div>
             <div className="text-5xl font-black text-gray-800">{totalGames}</div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-md border-b-4 border-yellow-300 text-center">
             <div className="text-gray-500 mb-2">获得星星总数</div>
             <div className="text-5xl font-black text-yellow-500">{totalStars}</div>
          </div>
       </div>

       {/* Chart Section */}
       <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg mb-8">
          <h3 className="text-xl font-bold text-gray-700 mb-6">各项能力平均得分</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 14}} axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="avg" name="平均分" radius={[10, 10, 0, 0]} barSize={40}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
       </div>
       
       {/* History List (Last 5) */}
       <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-100">
             <h3 className="text-xl font-bold text-gray-700">最近记录</h3>
          </div>
          <div className="divide-y divide-gray-100">
             {history.length === 0 ? (
                <div className="p-8 text-center text-gray-400">暂无游戏记录，快去训练吧！</div>
             ) : (
                history.slice().reverse().slice(0, 5).map((h, i) => {
                   const game = GAMES.find(g => g.id === h.gameType);
                   return (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50">
                         <div className="flex items-center gap-3">
                            <span className="text-2xl">{game?.icon}</span>
                            <span className="font-bold text-gray-700">{game?.title}</span>
                         </div>
                         <div className="flex items-center gap-4">
                            <span className="font-bold text-xl text-primary">{h.score}分</span>
                            <div className="flex text-yellow-400">
                               {'★'.repeat(h.stars)}
                               <span className="text-gray-200">{'★'.repeat(3 - h.stars)}</span>
                            </div>
                         </div>
                      </div>
                   )
                })
             )}
          </div>
       </div>

       <Button onClick={onBack} fullWidth variant="outline" size="lg">
         返回主菜单
       </Button>
    </div>
  );
};

export default Achievements;