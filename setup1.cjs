const fs = require('fs');
const path = require('path');
function w(f, c) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, c, 'utf8');
}

// mockData.js
w('src/data/mockData.js', String.raw`
export const platforms = [
  { name: 'Twitter', followers: 48200, growth: 12.5, engagement: 4.2, posts: 342, color: '#06b6d4' },
  { name: 'Instagram', followers: 125800, growth: 8.3, engagement: 6.8, posts: 198, color: '#8b5cf6' },
  { name: 'TikTok', followers: 89400, growth: 23.1, engagement: 9.4, posts: 87, color: '#ec4899' },
  { name: 'YouTube', followers: 34600, growth: 5.7, engagement: 3.1, posts: 52, color: '#ef4444' },
];

export const engagementData = Array.from({length:30},(_,i)=>{
  const d=new Date(2026,1,i+1);
  return {
    date: d.toLocaleDateString('en-US',{month:'short',day:'numeric'}),
    twitter: Math.floor(2000+Math.sin(i*0.5)*1000+i*50),
    instagram: Math.floor(4000+Math.cos(i*0.3)*1500+i*80),
    tiktok: Math.floor(5000+Math.sin(i*0.7)*2000+i*120),
    youtube: Math.floor(1000+Math.cos(i*0.4)*500+i*30),
  };
});

export const followerGrowth = Array.from({length:30},(_,i)=>{
  const d=new Date(2026,1,i+1);
  return {
    date: d.toLocaleDateString('en-US',{month:'short',day:'numeric'}),
    total: 250000+i*1200,
    twitter: 45000+i*120,
    instagram: 120000+i*400,
    tiktok: 55000+i*580,
    youtube: 30000+i*100,
  };
});

export const topPosts = [
  { id:1, platform:'Instagram', content:'Behind the scenes of our latest shoot', likes:12400, shares:890, comments:342, image:'https://picsum.photos/seed/p1/400/400', date:'Feb 25' },
  { id:2, platform:'TikTok', content:'This hack changed everything', likes:45200, shares:8900, comments:1203, image:'https://picsum.photos/seed/p2/400/400', date:'Feb 24' },
  { id:3, platform:'Twitter', content:'Thread: 10 lessons from scaling to 1M users', likes:8900, shares:3400, comments:567, image:'https://picsum.photos/seed/p3/400/400', date:'Feb 23' },
  { id:4, platform:'YouTube', content:'Full tutorial: Building with AI in 2026', likes:6700, shares:1200, comments:445, image:'https://picsum.photos/seed/p4/400/400', date:'Feb 22' },
  { id:5, platform:'Instagram', content:'New product reveal!', likes:18300, shares:2100, comments:876, image:'https://picsum.photos/seed/p5/400/400', date:'Feb 21' },
  { id:6, platform:'TikTok', content:'POV: When the code finally works', likes:67800, shares:12400, comments:2340, image:'https://picsum.photos/seed/p6/400/400', date:'Feb 20' },
];

export const demographics = {
  age: [
    { range:'18-24', value:28 },{ range:'25-34', value:35 },{ range:'35-44', value:20 },{ range:'45-54', value:11 },{ range:'55+', value:6 },
  ],
  gender: [
    { label:'Male', value:52, color:'#06b6d4' },{ label:'Female', value:41, color:'#8b5cf6' },{ label:'Other', value:7, color:'#ec4899' },
  ],
  locations: [
    { country:'United States', value:38 },{ country:'United Kingdom', value:14 },{ country:'Canada', value:11 },{ country:'Germany', value:8 },{ country:'Australia', value:7 },{ country:'India', value:6 },{ country:'Other', value:16 },
  ],
};

export const calendarEvents = [
  { id:1, title:'Product Launch Post', platform:'Instagram', date:'Mar 2', time:'10:00 AM', status:'scheduled', color:'#8b5cf6' },
  { id:2, title:'Weekly Thread', platform:'Twitter', date:'Mar 2', time:'2:00 PM', status:'scheduled', color:'#06b6d4' },
  { id:3, title:'Tutorial Video', platform:'YouTube', date:'Mar 3', time:'12:00 PM', status:'draft', color:'#ef4444' },
  { id:4, title:'Trending Challenge', platform:'TikTok', date:'Mar 4', time:'6:00 PM', status:'scheduled', color:'#ec4899' },
  { id:5, title:'AMA Session', platform:'Twitter', date:'Mar 5', time:'3:00 PM', status:'draft', color:'#06b6d4' },
  { id:6, title:'Behind the Scenes', platform:'Instagram', date:'Mar 6', time:'11:00 AM', status:'scheduled', color:'#8b5cf6' },
  { id:7, title:'Case Study Post', platform:'Twitter', date:'Mar 7', time:'9:00 AM', status:'idea', color:'#06b6d4' },
  { id:8, title:'Monthly Recap', platform:'YouTube', date:'Mar 8', time:'4:00 PM', status:'draft', color:'#ef4444' },
];

export const hashtags = [
  { tag:'#AI2026', posts:145, reach:890000, engagement:5.4, trending:'up' },
  { tag:'#BuildInPublic', posts:98, reach:620000, engagement:7.2, trending:'up' },
  { tag:'#TechStartup', posts:76, reach:450000, engagement:4.1, trending:'stable' },
  { tag:'#CodeLife', posts:112, reach:780000, engagement:6.8, trending:'up' },
  { tag:'#SaaS', posts:54, reach:340000, engagement:3.9, trending:'down' },
  { tag:'#Productivity', posts:67, reach:410000, engagement:5.1, trending:'stable' },
  { tag:'#WebDev', posts:89, reach:560000, engagement:6.2, trending:'up' },
  { tag:'#Growth', posts:43, reach:280000, engagement:4.5, trending:'down' },
];

export const notifications = [
  { id:1, type:'like', message:'Your Instagram post reached 10K likes!', time:'2m ago', read:false },
  { id:2, type:'follower', message:'500 new followers on TikTok today', time:'15m ago', read:false },
  { id:3, type:'comment', message:'Trending comment on your Twitter thread', time:'32m ago', read:false },
  { id:4, type:'share', message:'Your YouTube video was shared 1.2K times', time:'1h ago', read:true },
  { id:5, type:'alert', message:'Engagement rate dropped 2% on Instagram', time:'2h ago', read:true },
  { id:6, type:'milestone', message:'Reached 300K total followers!', time:'3h ago', read:true },
  { id:7, type:'like', message:'Twitter post going viral - 5K likes in 1hr', time:'4h ago', read:true },
  { id:8, type:'scheduled', message:'Scheduled post published on Instagram', time:'5h ago', read:true },
];
`);
console.log('mockData.js written');
