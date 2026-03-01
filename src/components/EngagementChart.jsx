import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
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
