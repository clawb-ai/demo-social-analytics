const fs = require('fs');
const path = require('path');
function w(f, c) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c, 'utf8'); }

w('src/components/Demographics.jsx', `import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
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
`);

w('src/components/ContentCalendar.jsx', `import { calendarEvents } from '../data/mockData';
import { Clock } from 'lucide-react';

const statusStyles = {
  scheduled: 'bg-emerald-500/10 text-emerald-400',
  draft: 'bg-amber-500/10 text-amber-400',
  idea: 'bg-gray-500/10 text-gray-400',
};

export default function ContentCalendar() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-4">Content Calendar</h2>
      <div className="space-y-3">
        {calendarEvents.map(event => (
          <div key={event.id} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-colors">
            <div className="w-1 h-10 rounded-full" style={{background:event.color}} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200 truncate">{event.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">{event.platform}</span>
                <span className="text-xs text-gray-600">•</span>
                <span className="text-xs text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3" />{event.date}, {event.time}</span>
              </div>
            </div>
            <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + statusStyles[event.status]}>{event.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
`);

w('src/components/HashtagTracker.jsx', `import { hashtags } from '../data/mockData';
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
`);

w('src/components/NotificationFeed.jsx', `import { useState } from 'react';
import { notifications } from '../data/mockData';
import { Bell, Heart, Users, MessageCircle, Share2, AlertTriangle, Award, Clock } from 'lucide-react';

const typeIcons = { like: Heart, follower: Users, comment: MessageCircle, share: Share2, alert: AlertTriangle, milestone: Award, scheduled: Clock };
const typeColors = { like: 'text-pink-400', follower: 'text-cyan-400', comment: 'text-blue-400', share: 'text-emerald-400', alert: 'text-amber-400', milestone: 'text-purple-400', scheduled: 'text-gray-400' };

export default function NotificationFeed() {
  const [open, setOpen] = useState(false);
  const unread = notifications.filter(n => !n.read).length;
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-lg bg-gray-800 border border-gray-700 hover:border-gray-600 transition-colors">
        <Bell className="w-5 h-5 text-gray-400" />
        {unread > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full text-[10px] font-bold flex items-center justify-center">{unread}</span>}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-12 z-50 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
            <div className="p-3 border-b border-gray-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Notifications</h3>
              <span className="text-xs text-cyan-400">{unread} new</span>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map(n => {
                const Icon = typeIcons[n.type] || Bell;
                return (
                  <div key={n.id} className={"flex items-start gap-3 p-3 border-b border-gray-800/50 " + (!n.read ? 'bg-cyan-500/5' : '')}>
                    <Icon className={"w-4 h-4 mt-0.5 shrink-0 " + (typeColors[n.type] || 'text-gray-400')} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-300">{n.message}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{n.time}</p>
                    </div>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
`);

console.log('Demographics + Calendar + Hashtags + Notifications done');
