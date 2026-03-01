import { useState } from 'react';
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
