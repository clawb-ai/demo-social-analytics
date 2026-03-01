import { hashtags } from '../data/mockData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function formatNum(n) { if(n>=1e6) return (n/1e6).toFixed(1)+'M'; if(n>=1e3) return (n/1e3).toFixed(1)+'K'; return n; }
const trendIcon = { up: TrendingUp, down: TrendingDown, stable: Minus };
const trendColor = { up: 'text-emerald-400', down: 'text-red-400', stable: 'text-gray-400' };

export default function HashtagTracker() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 h-full">
      <h2 className="text-lg font-semibold mb-4">Hashtag Performance</h2>
      <div className="space-y-3">
        {hashtags.map(h => {
          const Icon = trendIcon[h.trending];
          return (
            <div key={h.tag} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
              <div>
                <p className="text-sm font-medium text-cyan-400">{h.tag}</p>
                <p className="text-xs text-gray-500">{h.posts} posts • {formatNum(h.reach)} reach</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-300">{h.engagement}%</span>
                <Icon className={"w-4 h-4 " + trendColor[h.trending]} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
