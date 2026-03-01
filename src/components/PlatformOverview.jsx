import { platforms } from '../data/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

function formatNum(n) { if(n>=1e6) return (n/1e6).toFixed(1)+'M'; if(n>=1e3) return (n/1e3).toFixed(1)+'K'; return n; }

export default function PlatformOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {platforms.map(p => (
        <div key={p.name} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">{p.name}</span>
            <span className="w-3 h-3 rounded-full" style={{background:p.color}} />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{formatNum(p.followers)}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {p.growth > 0 ? <TrendingUp className="w-4 h-4 text-emerald-400" /> : <TrendingDown className="w-4 h-4 text-red-400" />}
              <span className={`text-sm ${p.growth>0?'text-emerald-400':'text-red-400'}`}>{p.growth}%</span>
            </div>
            <span className="text-xs text-gray-500">{p.engagement}% eng.</span>
          </div>
        </div>
      ))}
    </div>
  );
}
