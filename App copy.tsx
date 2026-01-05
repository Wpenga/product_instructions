import React from 'react';
import { Printer, Cpu, Battery, Monitor, HardDrive, Network, Settings, Gamepad2, ShieldCheck, Router, BookOpen, ShieldAlert, AlertTriangle, LifeBuoy } from 'lucide-react';
import firstPageImg from './img/B面.jpg';
import ceshi from './img/侧视 C面.jpg';
import houshi from './img/后视图.jpg';
import hegaiqian from './img/合盖前.jpg';
import hegaihou from './img/合盖后.jpg';
import backPageImg from './img/A面.jpg';
import jiekou from './img/丝印/背面丝印.jpg';
import cmian from './img/丝印/C面.jpg';
import chongdian from './img/串口屏/充电.png';
import fangdian from './img/串口屏/放电.png'
import mokuai from './img/逻辑图/模块连接图.png'
// --- Types ---

interface SpecItem {
  label: string;
  value: string;
}

// --- Components ---

const A4Page: React.FC<{ children: React.ReactNode; className?: string; pageNumber?: number }> = ({ children, className = '', pageNumber }) => {
  return (
    <div className={`w-[210mm] min-h-[297mm] mx-auto bg-white shadow-lg p-[15mm] mb-8 relative flex flex-col print:w-full print:min-h-full print:shadow-none print:m-0 print:mb-0 print:p-[15mm] page-break ${className}`}>
      {children}
      {/* Footer for every page */}
      <div className="absolute bottom-[10mm] left-[15mm] right-[15mm] border-t border-gray-300 pt-2 flex justify-between text-xs text-gray-500">
        <span>JY1560 便携应急指挥箱</span>
        <span>产品使用手册 | 第 {pageNumber} 页</span>
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ title: string; icon?: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center gap-2 border-b-2 border-slate-800 pb-2 mb-4 mt-6">
    {icon && <span className="text-slate-800">{icon}</span>}
    <h2 className="text-xl font-bold text-slate-900">{title}</h2>
  </div>
);

const SectionTitle: React.FC<{ title: string; icon?: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center gap-2 border-b border-slate-700 pb-1 mb-4 mt-6">
    {icon && <span className="text-slate-700">{icon}</span>}
    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
  </div>
);

const SpecRow: React.FC<{ label: string; value: string; isEven: boolean }> = ({ label, value, isEven }) => (
  <div className={`flex border-b border-gray-200 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="w-1/3 p-2 font-semibold text-gray-700 text-sm border-r border-gray-200 flex items-center">{label}</div>
    <div className="w-2/3 p-2 text-gray-800 text-sm">{value}</div>
  </div>
);

interface AccordionItemProps {
  title: string;
  content: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, content }) => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="bg-gray-50 p-3">
        <h4 className="font-medium text-gray-800">{title}</h4>
      </div>
      <div className="p-3 bg-white">
        <p className="text-sm text-gray-700 whitespace-pre-line">{content}</p>
      </div>
    </div>
  );
};

// --- Data ---

const hardwareSpecs: SpecItem[] = [
  { label: 'CPU', value: 'Intel i7-1355U (10核12线程)' },
  { label: '内存 (RAM)', value: '16GB' },
  { label: '存储', value: '512G SSD' },
  { label: '操作系统', value: 'Windows 10 Pro 正版系统' },
  { label: '显示屏', value: '13.3英寸 FHD (1920×1080), 1000 nits 高亮, 多点电容触控' },
  { label: '显卡', value: '集成显卡' },
  { label: '输入设备', value: '外置多功能蓝牙键盘, 2.4G连接' },
  { label: 'USB接口', value: '2× USB 3.0 Type-A' },
  { label: '显示接口', value: '1× HDMI 输入 (USB采集卡), 1× HDMI 输出' },
  { label: '音频接口', value: '1× 6芯手咪航插, 1× 3.5mm 输入, 1× 3.5mm 输出' },
  { label: '网络接口', value: '1× RJ45 LAN 10M/100M/1000M, 1× 5G全网通, 1× 4G全网通' },
  { label: '供电/电池', value: '120W适配器 (19V), 锂离子电池 14.8V/15000mAh (续航约4小时)' },
  { label: '工作环境', value: 'IP65防护等级, 工作温度 -10°C ~ +55°C' },
  { label: '尺寸/重量', value: 'TBD (黑色)' },
];

const troubleshootItems = [
  {
    title: '无法开机 / 黑屏',
    content: '1. 检查电池电量是否耗尽，连接适配器充电 15 分钟后尝试。\n2. 长按电源键 10 秒强制重启。\n3. 检查屏幕亮度是否被调至最低。'
  },
  {
    title: '系统运行卡顿 / 发热',
    content: '1. 检查散热出风口是否被遮挡。\n2. 任务管理器查看是否有高占用后台进程。\n3. 确保在适宜温度环境下使用 (-10°C ~ 55°C)。'
  },
  {
    title: '网络连接故障 (WiFi/5G)',
    content: '1. 检查物理开关/飞行模式是否开启。\n2. 若使用 5G/4G，请确认 SIM 卡插入方向正确且已激活。\n3. 尝试重置网络设置或重启路由器模块。'
  },
  {
    title: '接口无法识别设备',
    content: '1. 重新插拔设备，确保连接紧固。\n2. 检查设备管理器中驱动是否正常。\n3. 部分大功率 USB 设备可能需要独立供电。'
  }
];

// --- Main App Component ---

const App: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen">
      {/* Floating Print Button (Hidden in Print Mode) */}
      <div className="fixed top-6 right-6 z-50 no-print">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition-all font-semibold"
        >
          <Printer size={20} />
          导出 PDF / 打印
        </button>
      </div>

      {/* --- Page 1: Cover & Overview --- */}
      <A4Page className="flex flex-col justify-center text-center" pageNumber={1}>
        <div className="flex-1 flex flex-col justify-center items-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">JY1560</h1>
          <h2 className="text-3xl text-slate-600 mb-12">便携应急指挥箱</h2>
          
          {/* Product Image Placeholder */}
          <div className="w-[80%] aspect-video bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center mb-12 overflow-hidden shadow-inner">
             <img src={firstPageImg} alt="JY1560 Device View" className="w-full h-full object-cover opacity-80" />
          </div>

          <div className="text-left w-full max-w-lg mx-auto">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">主要特点</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2"><Cpu size={16}/> 高性能 i7 处理器 / 16G RAM</li>
                <li className="flex items-center gap-2"><Monitor size={16}/> 13.3寸 1000nit 高亮触控屏</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16}/> IP65 防护等级 / 坚固箱体</li>
                <li className="flex items-center gap-2"><Network size={16}/> 多种网络方式 (5G/4G/WiFi/卫星)</li>
                <li className="flex items-center gap-2"><Battery size={16}/> 内置 15000mAh 电池，超长续航</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-auto text-slate-400 text-sm mb-3">
          发布日期: 2025年12月16日
        </div>
      </A4Page>
  
  
   
   
      {/* --- Page 2: Cover & Preface & Safety --- */}
      <A4Page id="preface" pageNumber={2}>
        <div className="flex flex-col h-full">
          {/* Cover Header */}
          <div className="text-center py-12 border-b-2 border-slate-100 dark:border-slate-700 mb-8">
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">JY1560</h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-medium">高性能便携应急指挥终端</p>
            <p className="text-gray-400 mt-4 text-sm">用户操作指南 V1.0</p>
          </div>


          <SectionTitle title="一、 前言" icon={<BookOpen size={24}/>} />
          <div className="text-sm text-black  space-y-4 leading-relaxed">
            <p>
              <strong>1. 产品定位与核心价值：</strong><br/>
              JY1560 是一款专为应急指挥、野外作业及复杂工业环境设计的加固型便携终端。它集成了高性能计算平台、多种网络连接方式（5G/4G/卫星）以及专业的高亮触控显示屏，旨在为用户提供稳定、高效的现场指挥与数据处理能力。
            </p>
            <p>
              <strong>2. 文档用途：</strong><br/>
              本手册旨在帮助用户快速了解产品的硬件特性、接口功能、系统逻辑及常见故障处理方法。请在使用前仔细阅读，以确保设备的安全运行与最佳性能。
            </p>
          </div>


          <SectionTitle title="二、 注意事项" icon={<ShieldAlert size={24}/>} />
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle size={16}/> 安全禁忌
              </h4>
              {/* <ul className="list-disc list-inside space-y-1 text-black dark:text-red-300"> */}
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>严禁在通电状态下拆卸后盖或插拔内部模块。</li>
                <li>请务必使用原厂配备的 19V/120W 适配器充电。</li>
                <li>避免将电池置于高温 (&gt;60°C) 或极寒环境。</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-2">
                <ShieldCheck size={16}/> 维护建议
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>设备闲置时请盖好盖子，保持 IP65 防护。</li>
                <li>建议每 3 个月进行一次完整的充放电循环。</li>
                <li>清洁屏幕时请使用专用擦屏布，禁止喷洒酒精。</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-auto border-t pt-4 text-xs text-gray-500">
            <p><strong>保修说明：</strong> 主机保修 3 年，电池保修 1 年。人为损坏（如跌落碎屏、进水腐蚀）不在保修范围内。</p>
            <p><strong>售后热线：</strong> 400-888-1560</p>
          </div>
        </div>
      </A4Page>

      {/* --- Page 3: Hardware Specifications --- */}
      <A4Page pageNumber={3}>
        <SectionHeader title="硬件规格参数" icon={<Settings size={24} />} />
        
        <div className="border border-gray-300 rounded-lg overflow-hidden mb-8">
          {hardwareSpecs.map((spec, index) => (
            <SpecRow key={index} label={spec.label} value={spec.value} isEven={index % 2 === 0} />
          ))}
        </div>

        <SectionHeader title="产品外观视图" icon={<Monitor size={24} />} />
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                 <img src={ceshi} className="w-full h-full object-contain opacity-80 rounded" />
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正视图 (展开)</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={houshi} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">背视图 (接口)</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={hegaiqian} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">合盖1</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={hegaihou} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">合盖2</span>
            </div>
        </div>
      </A4Page>

      {/* --- Page 4: Device Interface Layout --- */}
      <A4Page pageNumber={4}>
        <SectionHeader title="设备接口布局" icon={<HardDrive size={24} />} />
        <div className="grid grid-cols-1 gap-6">
             <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50 text-center">
                <p className="text-gray-500 mb-2 font-mono text-sm">
                  {/* [请在此处插入背部接口详细示意图] */}
                  <img src={jiekou} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>

               
                {/* <div className="h-40 bg-gray-200 rounded flex items-center justify-center">
                  <img src={jiekou} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="text-gray-400">HDMI In/Out, USB 3.0, LAN, Audio Ports Layout</span>
                </div> */}
             </div>
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50 text-center">
                   <p className="text-gray-500 mb-2 font-mono text-sm">
                  {/* [请在此处插入背部接口详细示意图] */}
                  <img src={cmian} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
              </div>
        </div>
        {/* 页面剩余部分留空 */}
        <div className="flex-1"></div>
      </A4Page>

      {/* --- Page 5: System Logic & Connections --- */}
      <A4Page pageNumber={5}>
        {/* <SectionHeader title="系统模块连接逻辑" icon={<Cpu size={24} />} /> */}
        
        <div className="flex justify-center my-6">
          
          {/* SVG Diagram: Hardware Connections */}
          <svg width="600" height="240" viewBox="0 0 600 240" className="w-full">
            {/* Main PC Node */}
            <rect x="250" y="80" width="100" height="80" rx="10" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
            <text x="300" y="125" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e3a8a">PC主机</text>

            {/* Joystick Node (Left) */}
            <rect x="50" y="90" width="80" height="60" rx="8" fill="#e9d5ff" stroke="#9333ea" strokeWidth="2" />
            <text x="90" y="125" textAnchor="middle" fontSize="12" fill="#581c87">摇杆</text>
            <line x1="130" y1="120" x2="250" y2="120" stroke="black" strokeWidth="2" />
            <text x="190" y="115" textAnchor="middle" fontSize="10">COM1</text>

            {/* Camera Node (Top) */}
            <rect x="260" y="0" width="80" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <text x="300" y="30" textAnchor="middle" fontSize="12" fill="#14532d">球机</text>
            <line x1="300" y1="50" x2="300" y2="80" stroke="black" strokeWidth="2" />
            <text x="315" y="65" textAnchor="middle" fontSize="10">COM2</text>

            {/* Beidou Node (Bottom) */}
            <rect x="260" y="190" width="80" height="50" rx="8" fill="#fecaca" stroke="#dc2626" strokeWidth="2" />
            <text x="300" y="220" textAnchor="middle" fontSize="12" fill="#7f1d1d">北斗模块</text>
            <line x1="300" y1="160" x2="300" y2="190" stroke="black" strokeWidth="2" />
            <text x="315" y="180" textAnchor="middle" fontSize="10">COM3</text>

            {/* Screen Node (Bottom Right) */}
            <rect x="450" y="150" width="100" height="60" rx="8" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
            <text x="500" y="185" textAnchor="middle" fontSize="12" fill="#7c2d12">串口屏</text>
            <line x1="350" y1="140" x2="450" y2="180" stroke="black" strokeWidth="2" />
            <text x="400" y="155" textAnchor="middle" fontSize="10">COM5</text>
            
            {/* USB Switch (Right Top) */}
             <rect x="450" y="50" width="100" height="50" rx="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <text x="500" y="80" textAnchor="middle" fontSize="12" fill="#334155">模式按键</text>
            <line x1="350" y1="100" x2="450" y2="75" stroke="black" strokeWidth="2" />
            <text x="400" y="85" textAnchor="middle" fontSize="10">USB</text>
          </svg>
          
        </div>

        <SectionHeader title="系统网络连接逻辑" icon={<Router size={24} />} />
        
        <div className="flex justify-center my-6">
          {/* SVG Diagram: Network Logic */}
          <svg width="600" height="320" viewBox="0 0 600 320" className="w-full">
             {/* Router Center */}
             <rect x="240" y="120" width="120" height="80" rx="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
             <text x="300" y="165" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#854d0e">工业路由器</text>

             {/* Top Inputs */}
             <rect x="100" y="30" width="80" height="40" rx="6" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
             <text x="140" y="55" textAnchor="middle" fontSize="12" fill="#1e40af">4G 模组</text>
             <line x1="140" y1="70" x2="260" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />

             <rect x="260" y="30" width="80" height="40" rx="6" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
             <text x="300" y="55" textAnchor="middle" fontSize="12" fill="#1e40af">5G 模组</text>
             <line x1="300" y1="70" x2="300" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />

             <rect x="420" y="30" width="80" height="40" rx="6" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
             <text x="460" y="55" textAnchor="middle" fontSize="12" fill="#1e40af">WIFI 天线</text>
             <line x1="460" y1="70" x2="340" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />

             {/* External WAN */}
             <rect x="40" y="140" width="100" height="40" rx="6" fill="#fecaca" stroke="#dc2626" strokeWidth="2" />
             <text x="90" y="165" textAnchor="middle" fontSize="12" fill="#991b1b">卫星/北斗 (LAN)</text>
             <line x1="140" y1="160" x2="240" y2="160" stroke="#94a3b8" strokeWidth="2" />

             {/* Bottom Outputs */}
             <rect x="180" y="260" width="100" height="50" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
             <text x="230" y="290" textAnchor="middle" fontSize="12" fill="#1e293b">PC主机 (LAN)</text>
             <line x1="280" y1="200" x2="230" y2="260" stroke="#334155" strokeWidth="2" />

             <rect x="320" y="260" width="100" height="50" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
             <text x="370" y="290" textAnchor="middle" fontSize="12" fill="#1e293b">外部网口 (LAN)</text>
             <line x1="320" y1="200" x2="370" y2="260" stroke="#334155" strokeWidth="2" />
          </svg>
        </div>
        
        <div className="mt-8 bg-blue-50 p-4 rounded border border-blue-100 text-sm text-blue-900">
            <h4 className="font-bold mb-2">网络拓扑说明</h4>
            <ul className="list-disc list-inside space-y-1">
                <li>路由器作为核心数据交换中心，自动管理多链路聚合。</li>
                <li>PC主机通过内部LAN口连接路由器，获取网络访问权限。</li>
                <li>5G/4G/WIFI 为内部集成模组，通过软硬件开关进行切换。</li>
                <li>外部卫星设备可通过WAN/LAN口接入，扩展通信能力。</li>
            </ul>
        </div>
      </A4Page>

      {/* --- Page 6: Operation & Interface --- */}
      <A4Page pageNumber={6}>
        <SectionHeader title="串口屏界面说明" icon={<Monitor size={24} />} />
        
        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Battery size={18} /> 电池状态显示</h3>
            <p className="text-sm text-gray-600 mb-2">图标分为4格，每格代表25%电量。</p>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-100 p-4 rounded-lg flex gap-4 justify-center items-center">
                    <img src={fangdian} alt="正常放电" className="w-full h-full object-contain opacity-80 rounded" />
                    <div className="text-gray-400 text-xs">← 正常放电</div>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg flex gap-4 justify-center items-center">
                    <img src={chongdian} alt="充电中" className="w-full h-full object-contain opacity-80 rounded" />
                    <div className="text-gray-400 text-xs">← 充电状态 (带闪电标)</div>
                </div>
            </div>
        </div>

        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Network size={18} /> 信号与网络显示</h3>
            <p className="text-sm text-gray-600 mb-2">显示当前连接的通信链路类型。</p>
            <table className="w-full text-xs text-left border-collapse">
                     <thead>
                         <tr className="bg-gray-200">
                             <th className="p-2 border">图标文字</th>
                             <th className="p-2 border">含义</th>
                             <th className="p-2 border">按键</th>
                         </tr>
                     </thead>
                     <tbody>
                       
                         <tr>
                             <td className="p-2 border font-bold text-blue-600">5G / 4G</td>
                             <td className="p-2 border">4G/5G网络连接</td>
                             <td className="p-2 border">4G / 5G</td>
                         </tr>
                         <tr>
                             <td className="p-2 border font-bold text-blue-600">WIFI</td>
                             <td className="p-2 border">WIFI连接</td>
                             <td className="p-2 border">WIFI</td>
                         </tr>
                         <tr>
                             <td className="p-2 border font-bold text-blue-600">有线</td>
                             <td className="p-2 border">LAN直连</td>
                             <td className="p-2 border">卫星</td>
                         </tr>
                     </tbody>
                 </table>
        </div>

        <SectionHeader title="操作指南" icon={<Gamepad2 size={24} />} />
        <div className="space-y-4 text-gray-700 text-sm">
            <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong className="text-lg text-gray-900">1. 摇杆控制</strong>
                <p className="mt-1">
                    摇杆通过 <span className="font-mono bg-gray-100 px-1">COM1</span> 接口连接。测试时请确认上下左右方向正确，顺时针/逆时针旋转功能正常。
                </p>
            </div>
            
             <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong className="text-lg text-gray-900">2. IP地址显示</strong>
                <p className="mt-1">
                    系统默认显示 IP未连。连接路由器后，屏幕会自动抓取并显示以下IP：
                </p>
                <ul className="list-disc list-inside mt-2 text-gray-600">
                    <li>WIFI模式：显示无线网卡IP</li>
                    <li>卫星（有线）/4G/5G模式：显示有线网卡(LAN口)IP</li>
                </ul>
            </div>

            <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong className="text-lg text-gray-900">3. 信号强度阈值</strong>
                <p className="mt-1">
                   信号强度图标(Signal)共4格，逻辑如下：
                </p>
                <ul className="grid grid-cols-2 gap-2 mt-2 font-mono text-xs bg-gray-50 p-2 rounded text-black dark:text-gray-500">
                    <li>1格: Signal &lt; -105dBm</li>
                    <li>2格: -105 &le; Signal &lt; -100</li>
                    <li>3格: -100 &le; Signal &lt; -95</li>
                    <li>4格: -95 &le; Signal &lt; 0</li>
                </ul>
            </div>
        </div>
      </A4Page>

      {/* --- Page 7: Troubleshooting --- */}
      <A4Page pageNumber={7}>
        <div id="troubleshoot" className="mt-12">
          <SectionTitle title="八、 故障排查方向" icon={<LifeBuoy size={24}/>} />
          <div className="space-y-3">
            {troubleshootItems.map((item, idx) => (
              <AccordionItem key={idx} title={item.title} content={item.content} />
            ))}
          </div>
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded text-sm text-yellow-800 ">
            <strong>提示：</strong> 若上述操作无法解决问题，请记录故障现象（拍照或视频），并联系技术支持获取远程协助。请勿在未授权情况下尝试拆解维修。
          </div>
        </div>
      </A4Page>
    </div>
  );
};

export default App;