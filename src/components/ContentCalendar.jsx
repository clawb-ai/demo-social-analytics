import { calendarEvents } from '../data/mockData';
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
