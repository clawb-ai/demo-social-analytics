import { BarChart3, Home, Users, Calendar, Hash, TrendingUp, Layout, Bell } from 'lucide-react';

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
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm transition-colors ${activeTab===item.id ? 'bg-cyan-500/10 text-cyan-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}>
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
