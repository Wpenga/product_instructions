import React, { useState } from 'react';
import { Printer, Cpu, Battery, Monitor, HardDrive, Network, Settings, Gamepad2, ShieldCheck, Router, BookOpen, ShieldAlert, AlertTriangle, LifeBuoy } from 'lucide-react';
import firstPageImg from '../docs/300R/外观图/正视图.png';
import ceshi from '../docs/300R/外观图/侧视图.png';
import ceshi2 from '../docs/300R/外观图/侧视图2.png';
import houshi from '../docs/300R/外观图/背视图.png';
import jiekou from '../docs/300R/丝印图/后IO丝印图.png';
import cmian from '../docs/300R/丝印图/前IO丝印图.png';
import aggregationImg from '../docs/300R/其他/聚合原理说明2.png';
import lteStatusImg from '../docs/300R/路由器使用/LTE状态.png';
import configureAggregationImg from '../docs/300R/路由器使用/填写聚合.png';
import loginImg from '../docs/300R/路由器使用/登录.png';
import oledBootImg from '../docs/300R/OLED屏/开机界面.png';
import oledMainImg from '../docs/300R/OLED屏/主页.png';
import oledInfoImg from '../docs/300R/OLED屏/信息界面.png';

// Global print styles
const GlobalStyles = () => (
  <style jsx global>{`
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
  `}</style>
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
        <span>EVAK-300R-1U 三卡聚合路由器</span>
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
  { label: 'CPU', value: 'ARM-A53四核CPU 1.8Ghz' },
  { label: '内存 (RAM)', value: '2GB DDR4' },
  { label: '存储', value: '4GB eMMC' },
  { label: '操作系统', value: '嵌入式Linux系统' },
  { label: '显示屏', value: '2英寸网络状态显示屏' },
  { label: 'USB接口', value: '1×USB 3.0 Type-A' },
  { label: '网络接口', value: '3×RJ45 LAN 10M/100M/1000M 自适应以太网口\n 1×RJ45 WAN 10M/100M/1000M 自适应以太网口' },
  { label: '其他接口', value: '1×DCIN' },
  { label: '供电', value: 'DC 19V适配器' },
  { label: '工作环境', value: '工作温度 -20°C ~ +60°C\n工作湿度 5% - 90%，无凝露' },
  { label: '功能模块', value: '多链路聚合、5G/4G/3G全网通、双频WiFi' },
  { label: '配件', value: '电源适配器、保修卡、天线' },
];

const troubleshootItems = [
  {
    title: '无法开机',
    content: '1. 检查电源适配器是否连接正确\n2. 检查电源插座是否正常供电\n3. 尝试长按电源键10秒强制重启'
  },
  {
    title: '网络连接故障',
    content: '1. 检查SIM卡是否正确插入并激活\n2. 检查WAN口网线是否连接牢固\n3. 检查网络运营商信号强度\n4. 尝试重启设备或重置网络设置'
  },
  {
    title: 'WiFi连接问题',
    content: '1. 检查WiFi是否已开启\n2. 检查设备是否在WiFi信号覆盖范围内\n3. 尝试重新连接或忘记网络后重新连接\n4. 检查WiFi密码是否正确'
  },
  {
    title: '接口无法识别设备',
    content: '1. 检查USB设备是否兼容\n2. 尝试重新插拔设备'
  }
];

// --- Main Component ---

const ThreeHundredR: React.FC = () => {
  return (
    <>
      {/* --- Page 1: Cover & Overview --- */}
      <A4Page className="flex flex-col justify-center text-center" pageNumber={1}>
        <div className="flex-1 flex flex-col justify-center items-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">EVAK-300R-1U</h1>
          <h2 className="text-3xl text-slate-600 mb-12">三卡聚合路由器</h2>
          
          {/* Product Image */}
          <div className="w-[80%] aspect-video bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center mb-12 overflow-hidden shadow-inner">
             <img src={firstPageImg} alt="EVAK-300R-1U Device View" className="w-full h-full object-contain opacity-80" />
          </div>

          <div className="text-left w-full max-w-lg mx-auto">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">主要特点</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2"><Cpu size={16}/> ARM-A53四核1.8Ghz高性能处理器</li>
                <li className="flex items-center gap-2"><Network size={16}/> 多链路聚合技术，支持5G+4G+4G三卡聚合</li>
                <li className="flex items-center gap-2"><Monitor size={16}/> 双频WiFi (2.4GHz+5.8GHz)，最高速率1800Mbps</li>
                <li className="flex items-center gap-2"><HardDrive size={16}/> 4个千兆以太网口，满足多设备有线连接需求</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16}/> 工业级设计，工作温度-20°C~+60°C</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-auto text-slate-400 text-sm mb-3">
          发布日期: 2026年01月05日
        </div>
      </A4Page>

      {/* --- Page 2: Cover & Preface & Safety --- */}
      <A4Page id="preface" pageNumber={2}>
        <div className="flex flex-col h-full">
          {/* Cover Header */}
          <div className="text-center py-12 border-b-2 border-slate-100 dark:border-slate-700 mb-8">
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">EVAK-300R-1U</h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-medium">三卡聚合路由器</p>
            <p className="text-gray-400 mt-4 text-sm">用户操作指南 V1.0</p>
          </div>

          <SectionTitle title="一、 前言" icon={<BookOpen size={24}/>} />
          <div className="text-sm text-black  space-y-4 leading-relaxed">
            <p>
              <strong>1. 产品定位与核心价值：</strong><br/>
              EVAK-300R-1U 三卡聚合路由器是一款专为需要高带宽、高可靠性网络连接的场景设计的企业级网络设备。它集成了多链路聚合技术、5G/4G全网通支持以及工业级防护设计，旨在为用户提供稳定、高效的网络连接解决方案，适用于远程办公、应急通信、户外直播等多种场景。
            </p>
            <p>
              <strong>2. 文档用途：</strong><br/>
              本手册旨在帮助用户快速了解产品的硬件特性、接口功能、系统配置及常见故障处理方法。请在使用前仔细阅读，以确保设备的安全运行与最佳性能。
            </p>
          </div>

          <SectionTitle title="二、 注意事项" icon={<ShieldAlert size={24}/>} />
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle size={16}/> 安全禁忌
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>严禁在设备运行时打开机壳</li>
                <li>严禁使用非原厂提供的电源适配器</li>
                <li>严禁在潮湿、高温或易燃环境中使用本设备</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-2">
                <ShieldCheck size={16}/> 维护建议
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>定期检查设备通风口，确保散热良好</li>
                <li>避免在强电磁干扰环境中使用</li>
                <li>定期备份设备配置</li>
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
                 <img src={firstPageImg} className="w-full h-full object-contain opacity-80 rounded" />
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正视图</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={houshi} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">背视图</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={ceshi} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">侧视图1</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={ceshi2} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">侧视图2</span>
            </div>
        </div>
      </A4Page>

      {/* --- Page 4: Device Interface Layout --- */}
      <A4Page pageNumber={4}>
        <SectionHeader title="设备接口布局" icon={<HardDrive size={24} />} />
        <div className="grid grid-cols-1 gap-6">
             <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <img src={jiekou} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">后IO接口说明</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                    <li>天线接口：用于连接5G/4G/WiFi天线</li>
                    <li>电源接口：DC 19V电源输入</li>
                  </ul>
                </div>
             </div>
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                   <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <img src={cmian} alt="正面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">前IO接口说明</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                    <li>SIM卡槽*3：支持插入3张SIM卡</li>
                    <li>USB Dongle：USB扩展接口</li>
                    <li>WAN*1：广域网接口</li>
                    <li>LAN*3：局域网接口</li>
                    <li>电源开关：设备开机/关机控制</li>
                  </ul>
                </div>
              </div>
        </div>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-2">设备使用步骤</h4>
          <ol className="list-decimal list-inside space-y-2 text-sm text-blue-900">
            <li>接入天线：将天线连接到设备背面的天线接口</li>
            <li>接入SIM卡：将SIM卡插入设备正面的SIM卡槽</li>
            <li>接入电源：将电源适配器连接到设备背面的电源接口</li>
            <li>开机：按下设备正面的电源开关</li>
          </ol>
        </div>
        
        {/* 页面剩余部分留空 */}
        <div className="flex-1"></div>
      </A4Page>

      {/* --- Page 5: System Logic & Connections --- */}
      <A4Page pageNumber={5}>
        <SectionHeader title="网络链路聚合逻辑" icon={<Cpu size={24} />} />
        
        <div className="mt-4 bg-blue-50 p-2 rounded border border-blue-100 text-sm text-blue-900">
            <h4 className="font-bold mb-2">网络拓扑说明</h4>
            <ul className="list-disc list-inside space-y-1">
                <li>支持多链路聚合，将5G/4G/WAN等多条网络链路合并使用</li>
                <li>双频WiFi同时提供2.4GHz和5.8GHz无线网络</li>
                <li>4个千兆以太网口可连接多台有线设备</li>
                <li>支持USB接口扩展专线网络</li>
            </ul>
        </div>
        
        <div className="mt-6 flex justify-center">
            <img 
                src={aggregationImg} 
                alt="网络链路聚合原理说明" 
                title="网络链路聚合原理示意图"
                className="max-w-full max-h-[400px] object-contain opacity-90 rounded mx-auto"
                loading="lazy" 
                decoding="async" 
            />
        </div>
      </A4Page>
      
      <A4Page pageNumber={6}>
        <SectionHeader title="路由器使用说明" icon={<Router size={24} />} />
        
        <div className="mb-8">
          <h3 className="font-bold text-gray-800 mb-3 text-lg">一、Web界面使用</h3>
          
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">1. Web登录</h4>
            <p className="text-gray-600 mb-2">登录地址：<strong>192.168.6.1</strong></p>
            <p className="text-gray-600 mb-3">默认密码：<strong>admin</strong></p>
            <div className="flex justify-center">
              <img 
                src={loginImg} 
                alt="Web登录界面" 
                title="Web登录界面" 
                className="max-w-full max-h-[180px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
          
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">2. 查看LTE状态</h4>
            <p className="text-gray-600 mb-3">登录后可查看路由器LTE接入SIM卡的读取状态</p>
            <div className="flex justify-center">
              <img 
                src={lteStatusImg} 
                alt="LTE状态界面" 
                title="LTE状态界面" 
                className="max-w-full max-h-[180px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
          
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">3. 配置聚合地址</h4>
            <p className="text-gray-600 mb-3">在Web界面中可以配置聚合地址</p>
            <div className="flex justify-center">
              <img 
                src={configureAggregationImg} 
                alt="配置聚合地址" 
                title="配置聚合地址界面" 
                className="max-w-full max-h-[180px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
        </div>
        

      </A4Page>
      
      <A4Page pageNumber={7}>
        <SectionHeader title="网络状态显示说明" icon={<Monitor size={24} />} />
        
        <div className="mb-8">
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">1. 开机界面</h4>
            <p className="text-gray-600 mb-3">路由器开机时的显示界面</p>
            <div className="flex justify-center">
              <img 
                src={oledBootImg} 
                alt="开机界面" 
                title="开机界面" 
                className="max-w-full max-h-[200px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
          
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">2. 主要界面</h4>
            <p className="text-gray-600 mb-3">路由器正常工作时的主要显示界面</p>
            <div className="flex justify-center">
              <img 
                src={oledMainImg} 
                alt="主要界面" 
                title="主要界面" 
                className="max-w-full max-h-[200px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
          
          <div className="mb-4 pl-4">
            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">3. 信息界面</h4>
            <p className="text-gray-600 mb-3">显示路由器详细信息的界面</p>
            <div className="flex justify-center">
              <img 
                src={oledInfoImg} 
                alt="信息界面" 
                title="信息界面" 
                className="max-w-full max-h-[200px] object-contain rounded mx-auto"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </div>
        </div>
      </A4Page>
      {/* --- Page 8: Operation & Interface --- */}
      <A4Page pageNumber={8}>
        <SectionHeader title="网络状态显示屏界面说明" icon={<Monitor size={24} />} />
        
        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">基本状态显示</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li><strong>网络连接状态：</strong>显示当前连接的网络类型和信号强度</li>
                <li><strong>聚合状态：</strong>显示当前聚合状态</li>
                <li><strong>设备信息：</strong>显示设备型号和固件版本</li>
            </ul>
        </div>

        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">按键操作</h3>
            <table className="w-full text-xs text-left border-collapse">
                     <thead>
                         <tr className="bg-gray-200">
                             <th className="p-2 border">按键</th>
                             <th className="p-2 border">功能</th>
                         </tr>
                     </thead>
                     <tbody>
                         <tr>
                             <td className="p-2 border">电源键</td>
                             <td className="p-2 border">开机/关机</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">功能键</td>
                             <td className="p-2 border">切换显示界面/确认操作</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">上下键</td>
                             <td className="p-2 border">浏览菜单/调整参数</td>
                         </tr>
                     </tbody>
                 </table>
        </div>

        <SectionHeader title="操作指南" icon={<Gamepad2 size={24} />} />
        <div className="space-y-4 text-gray-700 text-sm flex-shrink-0">
            <div className="border-l-4 border-blue-500 pl-4 py-1 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">1. 初始设置</strong>
                <p className="mt-1">
                    1. 连接电源适配器，按下电源键开机<br/>
                    2. 等待设备启动完成，通过WiFi或有线连接设备<br/>
                    3. 打开浏览器，输入默认管理地址（192.168.6.1）<br/>
                    4. 登录管理界面，设置管理员密码
                </p>
            </div>
            
             <div className="border-l-4 border-blue-500 pl-4 py-1 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">2. SIM卡安装</strong>
                <p className="mt-1">
                    1. 关闭设备电源<br/>
                    2. 打开SIM卡插槽盖<br/>
                    3. 按照指示方向插入SIM卡<br/>
                    4. 关闭SIM卡插槽盖<br/>
                    5. 开机并检查网络连接状态
                </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4 py-4 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">3. 网络聚合设置</strong>
                <p className="mt-1">
                    1. 登录管理界面<br/>
                    2. 进入"网络聚合"设置页面<br/>
                    3. 选择需要聚合的网络接口<br/>
                    4. 配置聚合策略和优先级<br/>
                    5. 保存设置并重启设备
                </p>
            </div>
        </div>
      </A4Page>

      {/* --- Page 7: Troubleshooting --- */}
      <A4Page pageNumber={9}>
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
      {/* <A4Page pageNumber={8}> */}
        {/* <SectionTitle title="八、 选配项" icon={<Settings size={24}/>} />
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
                             <td className="p-2 border">服务</td>
                             <td className="p-2 border">私有云存储</td>
                             <td className="p-2 border">云端口映射定制</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">服务</td>
                             <td className="p-2 border">私有化部署</td>
                             <td className="p-2 border">部署聚合服务</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">网络</td>
                             <td className="p-2 border">移动网络</td>
                             <td className="p-2 border">3路5G</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制</td>
                             <td className="p-2 border">机身LOGO定制</td>
                             <td className="p-2 border">丝印/金属标贴</td>
                             <td className="p-2 border">尺寸：30×10mm（标准）</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制</td>
                             <td className="p-2 border">产品铭牌定制</td>
                             <td className="p-2 border">材质：金属/PVC/亚克力</td>
                             <td className="p-2 border">尺寸：50×30mm</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制</td>
                             <td className="p-2 border">包装定制</td>
                             <td className="p-2 border">定制说明书</td>
                             <td className="p-2 border">MOQ：10pcs</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制</td>
                             <td className="p-2 border">定制附件包</td>
                             <td className="p-2 border"></td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制</td>
                             <td className="p-2 border">颜色定制</td>
                             <td className="p-2 border">黑色/银色</td>
                             <td className="p-2 border"></td>
                         </tr>
                     </tbody>
                 </table>
        </div> */}

        {/* <SectionTitle title="九、 售后服务" icon={<LifeBuoy size={24}/>} />
        <div className="text-sm text-black space-y-4 leading-relaxed">
            <div>
              <strong>保修说明：</strong><br/>
              - 主机保修12个月，自购买之日起计算<br/>
              - 电源适配器等配件保修6个月<br/>
              - 人为损坏、自然灾害等因素造成的损坏不在保修范围内
            </div>
            <div>
              <strong>联系我们：</strong><br/>
              - 技术支持热线：400-123-4567<br/>
              - 邮箱：support@example.com<br/>
              - 网站：www.example.com
            </div>
        </div> */}
      {/* </A4Page> */}
    </>
  );
};

export default ThreeHundredR;