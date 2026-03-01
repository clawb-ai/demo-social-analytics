import { topPosts } from '../data/mockData';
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
