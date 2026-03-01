const fs = require('fs');
const path = require('path');
function w(f, c) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c, 'utf8'); }

w('src/components/EngagementChart.jsx', `import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { engagementData } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-xl">
      <p className="text-gray-300 text-sm mb-2">{label}</p>
      {payload.map((p,i) => (
        <p key={i} className="text-sm" style={{color:p.color}}>{p.name}: {p.value.toLocaleString()}</p>
      ))}
    </div>
  );
};

export default function EngagementChart() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-4">Engagement Over Time</h2>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={engagementData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="date" stroke="#6b7280" tick={{fontSize:12}} />
          <YAxis stroke="#6b7280" tick={{fontSize:12}} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line type="monotone" dataKey="twitter" stroke="#06b6d4" strokeWidth={2} dot={false} name="Twitter" />
          <Line type="monotone" dataKey="instagram" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Instagram" />
          <Line type="monotone" dataKey="tiktok" stroke="#ec4899" strokeWidth={2} dot={false} name="TikTok" />
          <Line type="monotone" dataKey="youtube" stroke="#ef4444" strokeWidth={2} dot={false} name="YouTube" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
`);

w('src/components/FollowerGrowth.jsx', `import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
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
`);

w('src/components/TopPosts.jsx', `import { topPosts } from '../data/mockData';
import { Heart, Share2, MessageCircle } from 'lucide-react';

function formatNum(n) { if(n>=1e6) return (n/1e6).toFixed(1)+'M'; if(n>=1e3) return (n/1e3).toFixed(1)+'K'; return n; }

const platformColors = { Instagram:'#8b5cf6', TikTok:'#ec4899', Twitter:'#06b6d4', YouTube:'#ef4444' };

export default function TopPosts() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-4">Top Performing Posts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topPosts.map(post => (
          <div key={post.id} className="bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden hover:border-gray-600 transition-colors">
            <img src={post.image} alt="" className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{background:platformColors[post.platform]+'20',color:platformColors[post.platform]}}>{post.platform}</span>
                <span className="text-xs text-gray-500">{post.date}</span>
              </div>
              <p className="text-sm text-gray-300 mb-3 line-clamp-2">{post.content}</p>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{formatNum(post.likes)}</span>
                <span className="flex items-center gap-1"><Share2 className="w-3.5 h-3.5" />{formatNum(post.shares)}</span>
                <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{formatNum(post.comments)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
`);

console.log('Charts + TopPosts done');
