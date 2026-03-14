'use client';
import React, { useState, useEffect, useRef } from 'react';

interface AgentState {
  name: string;
  role: string;
  status: 'idle' | 'thinking' | 'working' | 'speaking';
  progress: number;
}

interface DashboardData {
  isRunning: boolean;
  revenue: number;
  newFans: number;
  privateLeads: number;
  inspirationReuseRate: number;
  agentStates: AgentState[];
}

export default function SelfMediaConsole() {
  const [idea, setIdea] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [intent, setIntent] = useState('');
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [dashboardData, setDashboardData] = useState<DashboardData>({
    isRunning: false,
    revenue: 50000,
    newFans: 1200,
    privateLeads: 850,
    inspirationReuseRate: 0.85,
    agentStates: [
      { name: '房玄龄', role: '中书省·战略官', status: 'idle', progress: 0 },
      { name: '魏征', role: '门下省·风控官', status: 'idle', progress: 0 },
      { name: '杜如晦', role: '尚书省·COO', status: 'idle', progress: 0 },
      { name: '宋璟', role: '吏部·合作官', status: 'idle', progress: 0 },
      { name: '刘晏', role: '户部·财务官', status: 'idle', progress: 0 },
      { name: '张说', role: '礼部·内容官', status: 'idle', progress: 0 },
      { name: '李靖', role: '兵部·增长官', status: 'idle', progress: 0 },
      { name: '狄仁杰', role: '刑部·法务官', status: 'idle', progress: 0 },
      { name: '阎立德', role: '工部·技术官', status: 'idle', progress: 0 },
    ],
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const startOperation = async () => {
    if (!idea.trim()) return;
    setIsRunning(true);
    setChatHistory([]);
    setIntent('');
    setDashboardData(prev => ({ ...prev, isRunning: true }));
    
    setTimeout(() => {
      const mockIntent = '职场干货小红书账号，人设为「10年大厂运营总监」，核心受众30岁+大厂职场人，内容聚焦职场晋升、向上管理、副业搞钱硬核干货，3个月涨粉5万，变现路径：商单报价5000元/条，私域职场社群999元/年。';
      setIntent(mockIntent);
      setChatHistory(prev => [...prev, `【房玄龄·定位锚定】：${mockIntent}`]);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '房玄龄' ? { ...a, status: 'working', progress: 100 } : a
        ),
      }));
    }, 1000);

    setTimeout(() => {
      setChatHistory(prev => [...prev, '【李靖·增长官】：正在调研职场赛道竞品...']);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '李靖' ? { ...a, status: 'thinking', progress: 0 } : a
        ),
      }));
    }, 2000);

    setTimeout(() => {
      setChatHistory(prev => [...prev, '【李靖·增长官】：✅ 调研完成，挖掘出「向上管理」「35岁危机」「大厂副业」等高流量关键词！']);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '李靖' ? { ...a, status: 'working', progress: 100 } : a
        ),
      }));
    }, 4000);

    setTimeout(() => {
      setChatHistory(prev => [...prev, '【张说·内容官】：正在生成小红书爆款脚本...']);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '张说' ? { ...a, status: 'working', progress: 50 } : a
        ),
      }));
    }, 5000);

    setTimeout(() => {
      setChatHistory(prev => [...prev, '【张说·内容官】：✅ 您的专属硬核脚本已生成！']);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '张说' ? { ...a, status: 'working', progress: 100 } : a
        ),
      }));
    }, 7000);

    setTimeout(() => {
      setChatHistory(prev => [...prev, '【狄仁杰·法务官】：✅ 合规审核通过，无违规限流词！']);
      setDashboardData(prev => ({
        ...prev,
        agentStates: prev.agentStates.map(a =>
          a.name === '狄仁杰' ? { ...a, status: 'working', progress: 100 } : a
        ),
      }));
    }, 8000);

    setTimeout(() => {
      setIsRunning(false);
      setDashboardData(prev => ({
        ...prev,
        isRunning: false,
        agentStates: prev.agentStates.map(a => ({ ...a, status: 'idle', progress: 0 })),
      }));
      setChatHistory(prev => [...prev, '【杜如晦·COO】：✅ 所有内容已落地，成果包已生成！']);
    }, 10000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'working': return 'text-green-400';
      case 'thinking': return 'text-yellow-400';
      case 'speaking': return 'text-[#ffd700]';
      default: return 'text-gray-400';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'working': return 'bg-green-400';
      case 'thinking': return 'bg-yellow-400 blink-yellow';
      case 'speaking': return 'bg-[#ffd700]';
      case 'idle': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f1e] text-white font-mono">
      <div className="relative w-full h-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#16213e] to-[#0f0f1e]" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="pixel-font text-2xl md:text-3xl text-[#ffd700] text-center pixel-shadow">
            🏛️ AI三省六部·自媒体一人公司操作系统 🏛️
          </h1>
        </div>
      </div>

      <div className="w-full max-w-[1800px] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="pixel-border pixel-shadow bg-[#16213e] p-6 rounded-lg">
              <label className="block pixel-font text-[#ffd700] text-sm mb-3">👑 CEO需求输入</label>
              <div className="space-y-3">
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="例如：做一个职场干货小红书账号，定位30岁+大厂职场人，目标3个月涨粉5万..."
                  className="w-full h-32 bg-[#0f0f1e] border border-[#ffd700] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#ffd700] resize-none"
                  disabled={isRunning}
                />
                <button
                  onClick={startOperation}
                  disabled={isRunning || !idea.trim()}
                  className="w-full pixel-font bg-[#ffd700] text-[#0f0f1e] font-bold px-6 py-3 rounded-lg hover:bg-[#ffed4e] disabled:opacity-50 transition-all"
                >
                  {isRunning ? '⚙️ 内容生产中...' : '🚀 启动运营'}
                </button>
              </div>
              {intent && (
                <div className="mt-4 p-4 bg-[#0f0f1e] rounded-lg border border-green-400">
                  <div className="pixel-font text-green-400 text-xs mb-2">🎯 系统已锚定账号终极定位</div>
                  <div className="text-white text-sm">{intent}</div>
                </div>
              )}
            </div>

            <div className="pixel-border pixel-shadow bg-[#16213e] p-6 rounded-lg h-[400px] overflow-y-auto">
              <div className="pixel-font text-[#ffd700] text-sm mb-4">💬 内容生产实时会议</div>
              {chatHistory.map((msg, i) => (
                <div key={i} className="mb-3 p-3 bg-[#0f0f1e] rounded-lg text-sm">
                  {msg}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f1e] to-[#16213e] rounded-full border-8 border-[#ffd700]/30 pixel-shadow" />
              
              <div className="relative w-40 h-40 rounded-full border-8 border-[#ffd700] flex items-center justify-center z-20 tai-chi-spin">
                <div className="absolute w-20 h-20 bg-[#ffd700] rounded-full mix-blend-screen" />
                <div className="absolute w-10 h-10 bg-[#0f0f1e] rounded-full" />
                <div className="absolute w-5 h-5 bg-[#ffd700] rounded-full" />
                <span className="absolute pixel-font text-2xl font-bold text-[#0f0f1e] z-30">道</span>
              </div>
              
              <div className="absolute right-0 top-1/2 translate-x-16 cat-pulse text-4xl">🐱</div>
              <div className="absolute left-0 top-1/2 -translate-x-16 dog-bounce text-4xl">🐶</div>

              {dashboardData.agentStates.slice(0, 4).map((agent, i) => (
                <div key={agent.name} className={`absolute text-center ${i === 0 ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-4' : i === 1 ? 'right-0 top-1/2 translate-x-4 -translate-y-1/2' : i === 2 ? 'bottom-0 left-1/2 -translate-x-1/2 translate-y-4' : 'left-0 top-1/2 -translate-x-4 -translate-y-1/2'}`}>
                  <div className="pixel-font text-[#ffd700] text-xs">{agent.name}</div>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <div className={`w-2 h-2 rounded-full ${getStatusDot(agent.status)}`} />
                    <span className={`text-xs ${getStatusColor(agent.status)}`}>{agent.status === 'working' ? `${agent.progress}%` : agent.status === 'thinking' ? '思考' : agent.status === 'speaking' ? '发言' : '待命'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="pixel-border pixel-shadow bg-[#16213e] p-6 rounded-lg">
              <div className="pixel-font text-[#ffd700] text-sm mb-4">👥 三省六部官员</div>
              <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto">
                {dashboardData.agentStates.map((agent) => (
                  <div key={agent.name} className="pixel-border bg-[#0f0f1e] p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="pixel-font text-[#ffd700] text-xs">{agent.name}</div>
                        <div className="text-gray-400 text-xs">{agent.role}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${getStatusDot(agent.status)}`} />
                        <span className={`text-xs ${getStatusColor(agent.status)}`}>{agent.status === 'working' ? `${agent.progress}%` : agent.status === 'thinking' ? '思考中' : agent.status === 'speaking' ? '发言中' : '待命'}</span>
                      </div>
                    </div>
                    {agent.status === 'working' && (
                      <div className="w-full h-2 bg-gray-700 rounded">
                        <div className="h-full bg-green-400 rounded transition-all" style={{ width: `${agent.progress}%` }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
