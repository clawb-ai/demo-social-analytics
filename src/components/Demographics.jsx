import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { demographics } from '../data/mockData';

export default function Demographics() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-4">Audience Demographics</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm text-gray-400 mb-2">Gender Split</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={demographics.gender} dataKey="value" nameKey="label" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3}>
                {demographics.gender.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{background:'#1f2937',border:'1px solid #374151',borderRadius:'8px'}} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-3 mt-1">
            {demographics.gender.map(g => (
              <span key={g.label} className="flex items-center gap-1 text-xs text-gray-400">
                <span className="w-2 h-2 rounded-full" style={{background:g.color}} />{g.label} {g.value}%
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm text-gray-400 mb-2">Age Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={demographics.age} layout="vertical">
              <XAxis type="number" stroke="#6b7280" tick={{fontSize:11}} />
              <YAxis type="category" dataKey="range" stroke="#6b7280" tick={{fontSize:11}} width={45} />
              <Tooltip contentStyle={{background:'#1f2937',border:'1px solid #374151',borderRadius:'8px'}} />
              <Bar dataKey="value" fill="#06b6d4" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-sm text-gray-400 mb-2">Top Locations</h3>
        <div className="space-y-2">
          {demographics.locations.map(loc => (
            <div key={loc.country} className="flex items-center gap-3">
              <span className="text-sm text-gray-300 w-28 shrink-0">{loc.country}</span>
              <div className="flex-1 bg-gray-800 rounded-full h-2">
                <div className="bg-cyan-500 h-2 rounded-full" style={{width:loc.value+'%'}} />
              </div>
              <span className="text-xs text-gray-500 w-8 text-right">{loc.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
