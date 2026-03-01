const fs = require('fs');
const path = require('path');
function w(f, c) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c, 'utf8'); }

w('src/App.jsx', `import { useState } from 'react';
import Sidebar from './components/Sidebar';
import PlatformOverview from './components/PlatformOverview';
import EngagementChart from './components/EngagementChart';
import TopPosts from './components/TopPosts';
import Demographics from './components/Demographics';
import FollowerGrowth from './components/FollowerGrowth';
import ContentCalendar from './components/ContentCalendar';
import HashtagTracker from './components/HashtagTracker';
import NotificationFeed from './components/NotificationFeed';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Social Analytics</h1>
              <p className="text-gray-400 text-sm">Real-time performance across all platforms</p>
            </div>
            <div className="flex items-center gap-3">
              <select className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-cyan-500">
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
              </select>
              <NotificationFeed />
            </div>
          </header>
          <PlatformOverview />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2"><EngagementChart /></div>
            <div><HashtagTracker /></div>
          </div>
          <FollowerGrowth />
          <TopPosts />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Demographics />
            <ContentCalendar />
          </div>
        </div>
      </main>
    </div>
  );
}
`);

w('src/components/Sidebar.jsx', `import { BarChart3, Home, Users, Calendar, Hash, TrendingUp, Layout, Bell } from 'lucide-react';

const nav = [
  { id:'overview', icon: Home, label:'Overview' },
  { id:'engagement', icon: TrendingUp, label:'Engagement' },
  { id:'audience', icon: Users, label:'Audience' },
  { id:'content', icon: Layout, label:'Content' },
  { id:'calendar', icon: Calendar, label:'Calendar' },
  { id:'hashtags', icon: Hash, label:'Hashtags' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-8 px-2">
        <BarChart3 className="w-8 h-8 text-cyan-400" />
        <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">SocialPulse</span>
      </div>
      <nav className="flex-1 space-y-1">
        {nav.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)}
            className={\`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm transition-colors \${activeTab===item.id ? 'bg-cyan-500/10 text-cyan-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}\`}>
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="border-t border-gray-800 pt-4 px-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-sm font-bold">C</div>
          <div><p className="text-sm font-medium">Clawb Agency</p><p className="text-xs text-gray-500">Pro Plan</p></div>
        </div>
      </div>
    </aside>
  );
}
`);

w('src/components/PlatformOverview.jsx', `import { platforms } from '../data/mockData';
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
              <span className={\`text-sm \${p.growth>0?'text-emerald-400':'text-red-400'}\`}>{p.growth}%</span>
            </div>
            <span className="text-xs text-gray-500">{p.engagement}% eng.</span>
          </div>
        </div>
      ))}
    </div>
  );
}
`);

console.log('App + Sidebar + PlatformOverview done');
