import { useState } from 'react';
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
