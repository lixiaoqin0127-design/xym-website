import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Play, Bell, ChevronRight, 
  Gamepad2, Info, Users, Mail, Bot, MapPin, Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ChatWidget from './components/ChatWidget';
import { cn } from './lib/utils';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Star background generation
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; delay: string }[]>([]);
  
  useEffect(() => {
    const newStars = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 1.5 + 0.5}px`,
      delay: `${Math.random() * 5}s`
    }));
    setStars(newStars);
  }, []);

  const games = [
    {
      id: 'yinshang',
      title: '殷商之谜',
      status: '敬请期待',
      description: '孤独的星际调查员 YH127 为寻找文明存续能量降临地球，意外穿越至神秘殷商。他试图夺取蕴含强大力量的甲骨，却因亵渎信仰遭遇挫败。在与妇好等殷商先民的相遇中，YH127 逐渐领悟：文明真正的能量并非掠夺可得，而是源于代代相传的信仰与传承。最终他放下掠夺之心，见证甲骨文跨越千年的永恒魅力。',
      image: '/tp/3.png',
      video: '/视频/殷商之迷.mp4'
    },
    {
      id: 'yunshang',
      title: '云上乐园',
      status: '已上线',
      description: '当宝宝拥有 "时间暂停" 挂！厌奶期出逃，开启云上乐园大冒险！激光阵、漩涡球、动物迷宫通通拿下！看超能婴儿如何玩转乐园，成为最靓的崽！温馨回归，猜猜他下次什么时候再出发？',
      image: '/tp/1.png',
      video: '/视频/云上乐园.mp4'
    },
    {
      id: 'music',
      title: '音乐光年',
      status: '已上线',
      description: '当音乐成为武器，旋律就是战力！2122年共鸣都市遭遇静默危机，脉冲星、谐律等六人小队集结，以琴键、声波发生器、战术平板为刃，用节奏破解谜题、用旋律对抗寂静。从协同闯关到终极共演，看他们如何用音乐改写命运，守护文明的声音！',
      image: '/tp/2.png',
      video: '/视频/音乐光年.mp4'
    }
  ];

  const news = [
    {
      title: '《云上乐园》正式上线',
      status: '已上线',
      date: '2026-03-20',
      progress: 100,
      description: '全平台正式开启云上大冒险！激光阵、漩涡球等你来挑战，快来开启宝宝的超能之旅。'
    },
    {
      title: '《音乐光年》律动开启',
      status: '已上线',
      date: '2026-03-25',
      progress: 100,
      description: '共鸣都市集结完毕，六人小队正式出击！用旋律对抗寂静，守护文明的声音。'
    },
    {
      title: '《殷商之谜》深度打磨中',
      status: '敬请期待',
      date: '2026-08-01',
      progress: 65,
      description: '为了追求极致的沉浸感与历史厚度，我们正在对《殷商之谜》进行最后的细节优化，敬请期待。'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#00e5ff] selection:text-black overflow-x-hidden">
      {/* Background Image & Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
          style={{ 
            backgroundImage: `url('/tp/6.png')`,
            filter: ' brightness(0.65) contrast(1.5)'
          }}
        />
        
        {/* Central Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[5600px] h-[5600px] bg-blue-950/5 blur-[1250px] rounded-full" />
        
        {/* Subtle Stars Overlay */}
        {stars.map(star => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              opacity: 0.00000000005
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-[5%] py-5 backdrop-blur-md border-b border-white/5 bg-black/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00e5ff] to-[#7000ff] p-0.5">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
              <img src="/tp/5.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-bold tracking-wider">星云猫</h1>
            <p className="text-[10px] opacity-70 uppercase tracking-widest">探索游戏新次元</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 bg-white/5 px-8 py-2.5 rounded-full border border-white/10">
          <a href="#" className="text-sm font-medium hover:text-[#00e5ff] transition-colors">首页</a>
          <a href="#about" className="text-sm font-medium hover:text-[#00e5ff] transition-colors">关于我们</a>
          <a href="#games" className="text-sm font-medium hover:text-[#00e5ff] transition-colors">游戏中心</a>
          <a href="#vr-experience" className="text-sm font-medium hover:text-[#00e5ff] transition-colors">线下体验</a>
          <button 
            onClick={() => setIsNewsModalOpen(true)}
            className="text-sm font-medium hover:text-[#00e5ff] transition-colors flex items-center gap-2"
          >
            最新资讯
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          </button>
          <a href="#community" className="text-sm font-medium hover:text-[#00e5ff] transition-colors">玩家社区</a>
        </nav>

        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-white/5 border border-white/10"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-[84px] left-0 right-0 z-40 px-4"
          >
            <nav className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-4 hover:bg-white/5 border-b border-white/5">首页</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-4 hover:bg-white/5 border-b border-white/5">关于我们</a>
              <a href="#games" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-4 hover:bg-white/5 border-b border-white/5">游戏中心</a>
              <a href="#vr-experience" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-4 hover:bg-white/5 border-b border-white/5">线下体验</a>
              <button 
                onClick={() => { setIsNewsModalOpen(true); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-6 py-4 hover:bg-white/5 border-b border-white/5 flex items-center gap-2"
              >
                最新资讯
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
              </button>
              <a href="#community" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-4 hover:bg-white/5">玩家社区</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="games" className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
              探索无限可能
            </h2>
            <p className="text-lg opacity-60">精品游戏 · 沉浸体验 · 极致享受</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {games.map(game => (
              <motion.div
                key={game.id}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-[#00e5ff]/50 transition-all duration-500 shadow-2xl"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={game.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Status Badge */}
                {'status' in game && (
                  <div className="absolute top-6 left-6 z-10 px-3 py-1 rounded-full bg-[#7000ff] text-white text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    {game.status as string}
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold mb-2">{game.title}</h3>
                  <p className="text-sm opacity-70 mb-6 line-clamp-3">{game.description}</p>
                  <button 
                    onClick={() => setActiveVideo(game.video)}
                    className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#00e5ff] hover:text-black transition-all group-hover:shadow-[0_0_20px_#00e5ff]"
                  >
                    <Play size={20} fill="currentColor" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VR Experience Section */}
      <section id="vr-experience" className="relative z-10 py-24 px-4 bg-gradient-to-b from-black to-[#00e5ff]/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00e5ff]/10 border border-[#00e5ff]/30 text-[#00e5ff] text-xs font-bold mb-6">
                <Monitor size={14} />
                线下沉浸式体验
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                身临其境，<br />
                <span className="text-[#00e5ff]">北京沉浸世界VR体验馆</span>
              </h2>
              <p className="text-lg opacity-80 mb-8 leading-relaxed">
                想亲身在《云上乐园》中开启大冒险，还是想在《音乐光年》中挥洒热血？我们的游戏现已正式上线北京沉浸世界VR体验馆。
                在这里，最顶尖的VR设备将带你跨越次元，开启一场前所未有的感官盛宴。
              </p>
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <MapPin className="text-[#00e5ff] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-1">体验地址</h4>
                  <p className="text-sm opacity-60">北京市朝阳区（具体地址请咨询馆内客服）</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00e5ff] to-[#7000ff] opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
                <img 
                  src="/tp/7.png" 
                  alt="VR Experience" 
                  className="relative rounded-3xl border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="relative z-10 py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 px-4">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <img 
                src="/tp/4.png" 
                alt="About" 
                className="rounded-3xl shadow-[0_0_50px_rgba(0,229,255,0.1)] border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#00e5ff]/10 backdrop-blur-3xl rounded-full -z-10" />
            </div>
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold mb-6">关于我们</h2>
            <p className="text-lg leading-relaxed opacity-80 mb-8">
              成都星云猫网络科技有限公司，立足成都、辐射全域，专注科技服务领域，深耕人工智能、大数据、软件开发等核心板块，以专业技术赋能发展，兼具多元业务布局，合规高效、务实创新。
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 justify-center md:justify-start opacity-70">
                <Mail size={18} className="text-[#00e5ff]" />
                <span>lilanhao@xym-tech.com</span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start opacity-70">
                <Users size={18} className="text-[#00e5ff]" />
                <span>专注科技服务 · 赋能未来发展</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player Community Section */}
      <section id="community" className="relative z-10 py-24 px-4 bg-gradient-to-b from-[#00e5ff]/5 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">玩家社区</h2>
            <p className="text-lg opacity-60">交流心得 · 分享快乐 · 结识同伴</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white/5 p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all group cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Avatar" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{i === 1 ? '星际调查员_YH' : i === 2 ? '超能奶爸' : '共鸣指挥官'}</p>
                    <p className="text-[10px] opacity-50">{i}小时前发布</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-[#00e5ff] transition-colors">
                  {i === 1 ? '《殷商之谜》：甲骨文真的有神秘力量吗？' : i === 2 ? '《云上乐园》：如何快速通过激光阵？' : '《音乐光年》：六人小队最强阵容推荐'}
                </h3>
                <p className="text-sm opacity-60 line-clamp-2 mb-4">
                  {i === 1 ? '刚玩到YH127穿越回殷商那段，剧情太震撼了，甲骨文的特效做得真棒！' : i === 2 ? '宝宝的时间暂停技能太好用了，激光阵那里只要卡好时间就能轻松过关。' : '脉冲星和谐律的连携技简直是寂静危机的克星，大家一定要试试这个组合。'}
                </p>
                <div className="flex items-center justify-between text-xs opacity-50">
                  <div className="flex gap-4">
                    <span>❤️ {i * 150 + 80}</span>
                    <span>💬 {i * 30 + 15}</span>
                  </div>
                  <span>👁️ {i * 2.5}k</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-10 py-4 rounded-full border border-white/20 hover:bg-[#00e5ff] hover:border-[#00e5ff] hover:text-black font-bold transition-all flex items-center gap-2 mx-auto group">
              进入玩家社区 <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 border-t border-white/5 bg-black">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00e5ff] to-[#7000ff] p-0.5 shadow-[0_0_20px_rgba(0,229,255,0.1)]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                <img src="/tp/5.png" alt="Logo" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-2xl font-bold tracking-wider">星云猫</span>
          </div>
          <div className="text-sm opacity-40 text-center md:text-right space-y-1">
            <p>© 2026 成都星云猫网络科技有限公司</p>
            <p>官方邮箱：lilanhao@xym-tech.com</p>
          </div>
        </div>
      </footer>

      {/* News Modal */}
      <AnimatePresence>
        {isNewsModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-2xl bg-[#111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#00e5ff]/10 to-transparent">
                <div className="flex items-center gap-3">
                  <Bell className="text-[#00e5ff]" />
                  <h3 className="text-2xl font-bold">最新资讯</h3>
                </div>
                <button onClick={() => setIsNewsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X />
                </button>
              </div>

              <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                {news.map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#00e5ff]/30 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#00e5ff] text-black mb-2">
                          {item.status}
                        </span>
                        <h4 className="text-xl font-bold">{item.title}</h4>
                      </div>
                      <div className="text-right">
                        <p className="text-xs opacity-50">预计上线</p>
                        <p className="font-mono text-[#00e5ff]">{item.date}</p>
                      </div>
                    </div>
                    <p className="text-sm opacity-70 mb-4">{item.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="opacity-50">进度</span>
                        <span className="text-[#00e5ff]">{item.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#00e5ff] to-[#7000ff] transition-all duration-1000" 
                          style={{ width: `${item.progress}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white/5 text-center">
                <button 
                  onClick={() => setIsNewsModalOpen(false)}
                  className="px-8 py-3 bg-[#00e5ff] text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,229,255,0.4)]"
                >
                  我知道了
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden border border-white/10"
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black rounded-full text-white transition-colors"
              >
                <X />
              </button>
              <video 
                src={activeVideo} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  );
}
