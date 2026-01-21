import React, { useState } from 'react';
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
import wangluo from './img/逻辑图/网络连接.png'

// Import 300R component
import ThreeHundredR from './pages/300R';
// Import EPG-D3000M component
import EPGD3000M from './pages/EPGD3000M';
// Import T-1000S-C271 component
import T1000SC271 from './pages/T-1000S-C271';

// Global print styles
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @media print {
      .page-break { page-break-before: always; }
      .page-break:first-child { page-break-before: avoid; }
      .page-break-inside-avoid { page-break-inside: avoid; }
      .no-print { display: none !important; }
      body { margin: 0; padding: 0; }
      div { break-inside: avoid; }
      table { break-inside: avoid; }
      ul { break-inside: avoid; }
      li { break-inside: avoid; }
    }
  ` }} />
);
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
    <div className="w-2/3 p-2 text-gray-800 text-sm whitespace-pre-line">{value}</div>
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
  { label: '显示屏', value: '15.6英寸 FHD (1920×1080), 1000 nits 高亮, 多点电容触控' },
  { label: '显卡', value: '集成显卡' },
  { label: '输入设备', value: '外置多功能蓝牙键盘, 2.4G连接' },
  { label: 'USB接口', value: '2× USB 3.0 Type-A，2× USB 2.0 Type-A' },
  { label: '显示接口', value: '1× HDMI 输入, 1× HDMI 输出，1× VGA 输出' },
  { label: '音频接口', value: '1× 手咪航插, 1× 3.5mm 输入, 1× 3.5mm 输出' },
  { label: '网络接口', value: '1× WAN，1× LAN（调试） , 1× SIM卡(5G), 1× SIM卡槽(4G)' },
  { label: '供电/电池', value: '120W适配器 (19V), 锂离子电池 14.8V/15000mAh (续航约4小时)' },
  { label: '工作环境', value: 'IP65防护等级, 工作温度 -10°C ~ +55°C' },
  { label: '功能模块', value: '摇杆、球机、单北斗定位、串口屏' },
  { label: '配件', value: '电源线、适配器、无线键盘、球机、手咪' },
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

// JY1560 Content Component
const JY1560Content: React.FC = () => {
  return (
    <>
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
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正视图 (储物仓)</span>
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
                  <img src={jiekou} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
             </div>
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50 text-center">
                   <p className="text-gray-500 mb-2 font-mono text-sm">
                  <img src={cmian} alt="C面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
              </div>
        </div>
        <div className="flex-1"></div>
      </A4Page>

      {/* --- Page 5: System Logic & Connections --- */}
      <A4Page pageNumber={5}>
        <SectionHeader title="系统模块连接逻辑" icon={<Cpu size={24} />} />
        
        <div className="flex justify-center my-6">
          <img 
            src={mokuai} 
            alt="系统模块连接逻辑图" 
            title="系统模块连接逻辑示意图"
            className="max-w-full max-h-[300px] object-contain opacity-80 rounded mx-auto"
            loading="lazy" 
            decoding="async" 
          />
        </div>

        <SectionHeader title="系统网络连接逻辑" icon={<Router size={24} />} />
        
        <div className="flex justify-center my-4">
          <img 
            src={wangluo} 
            alt="系统网络连接逻辑图"
            title="系统网络连接逻辑示意图"
            className="max-w-full max-h-[250px] object-contain opacity-80 rounded mx-auto"
            loading="lazy" 
            decoding="async" 
          />
        </div>
        
        <div className="mt-4 bg-blue-50 p-2 rounded border border-blue-100 text-sm text-blue-900">
            <h4 className="font-bold mb-2">网络拓扑说明</h4>
            <ul className="list-disc list-inside space-y-1">
                <li>路由器作为核心数据交换中心</li>
                <li>PC主机通过内部WAN口连接路由器，获取网络访问权限。</li>
                <li>5G/4G/WIFI 为内部集成模组，通过软硬件开关进行切换。</li>
                <li>外部卫星设备可通过WAN接入，扩展通信能力。</li>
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
            <p className="text-sm text-gray-600 mb-2">显示当前连接的通信链路类型，可以通过按键切换网络。</p>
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
                             <td className="p-2 border">5G / 4G</td>
                             <td className="p-2 border">当前连接的5G或4G网络</td>
                             <td className="p-2 border">网络切换键</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">WiFi</td>
                             <td className="p-2 border">当前连接的WiFi网络</td>
                             <td className="p-2 border">WiFi开关</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">Satellite</td>
                             <td className="p-2 border">卫星网络连接状态</td>
                             <td className="p-2 border">卫星开关</td>
                         </tr>
                     </tbody>
                </table>
        </div>
      </A4Page>

      {/* --- Page 7: Troubleshooting --- */}
      <A4Page pageNumber={7}>
        <div id="troubleshoot" className="mt-12">
          <SectionTitle title="七、 故障排查方向" icon={<LifeBuoy size={24}/>} />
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

      {/* --- Page 8: Optional Items & After-sales --- */}
      <A4Page pageNumber={8}>
        <SectionTitle title="八、 选配项" icon={<Settings size={24}/>} />
        <div className="mb-8">
            <table className="w-full text-xs text-left border-collapse">
                     <thead>
                         <tr className="bg-gray-200">
                             <th className="p-2 border">功能类别</th>
                             <th className="p-2 border">选配项</th>
                             <th className="p-2 border">规格说明</th>
                             <th className="p-2 border">备注</th>
                         </tr>
                     </thead>
                     <tbody>
                         <tr>
                             <td className="p-2 border" rowSpan={2}>网络模块</td>
                             <td className="p-2 border">卫星通信模块</td>
                             <td className="p-2 border">支持北斗短报文通信</td>
                             <td className="p-2 border">需额外配置天线</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">4G/5G扩展模块</td>
                             <td className="p-2 border">支持双4G或5G+4G组合</td>
                             <td className="p-2 border">需额外SIM卡</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">存储扩展</td>
                             <td className="p-2 border">SSD扩展</td>
                             <td className="p-2 border">支持最高1TB SSD</td>
                             <td className="p-2 border">需专业人员安装</td>
                         </tr>
                     </tbody>
                </table>
        </div>
        
        <SectionTitle title="九、 售后支持" icon={<ShieldCheck size={24}/>} />
        <div className="space-y-2 text-sm">
            <p><strong>保修期限：</strong> 主机保修 3 年，电池保修 1 年。</p>
            <p><strong>保修范围：</strong> 非人为损坏的硬件故障。</p>
            <p><strong>售后热线：</strong> 400-888-1560</p>
            <p><strong>技术支持邮箱：</strong> support@example.com</p>
            <p><strong>官网：</strong> www.example.com</p>
        </div>
      </A4Page>
    </>
  );
};

// Main App Component
const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState('JY1560');

  const handlePrint = () => {
    window.print();
  };

  const handleProductChange = (product: string) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen">
      <GlobalStyles />
      {/* Product Selection Dropdown (Hidden in Print Mode) */}
      <div className="fixed top-6 left-6 z-50 no-print">
        <select
          value={selectedProduct}
          onChange={(e) => handleProductChange(e.target.value)}
          className="bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="JY1560">JY1560 便携应急指挥箱</option>
          <option value="300R">EVAK-300R-1U 三卡聚合路由器</option>
          <option value="EPG-D3000M">EPG-3000M 国产飞腾半加固笔记本</option>
          <option value="T-1000S-C271">T-1000S 应急通信橇(二代)</option>
        </select>
      </div>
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

      {/* Render the appropriate content based on selected product */}
      {selectedProduct === 'JY1560' ? (
        <JY1560Content />
      ) : selectedProduct === '300R' ? (
        <ThreeHundredR />
      ) : selectedProduct === 'EPG-D3000M' ? (
        <EPGD3000M />
      ) : (
        <T1000SC271 />
      )}
    </div>
  );
};

export default App;