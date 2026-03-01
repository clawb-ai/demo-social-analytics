import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { followerGrowth } from '../data/mockData';

export default function FollowerGrowth() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-4">Follower Growth</h2>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={followerGrowth}>
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="date" stroke="#6b7280" tick={{fontSize:12}} />
          <YAxis stroke="#6b7280" tick={{fontSize:12}} tickFormatter={v=>(v/1000)+'K'} />
          <Tooltip contentStyle={{background:'#1f2937',border:'1px solid #374151',borderRadius:'8px'}} labelStyle={{color:'#9ca3af'}} />
          <Area type="monotone" dataKey="total" stroke="#06b6d4" strokeWidth={2} fill="url(#colorTotal)" name="Total Followers" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
