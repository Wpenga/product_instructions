import React from 'react';
import { Printer, Cpu, Battery, Monitor, HardDrive, Network, Settings, ShieldCheck, BookOpen, ShieldAlert, AlertTriangle, LifeBuoy } from 'lucide-react';
import frontViewImg from '../docs/EPG-D3000M/正视图.jpg';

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
        <span>EPG-3000M 国产飞腾半加固笔记本</span>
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
  { label: 'CPU', value: '飞腾D3000M/8核 主频2.3 GHz' },
  { label: '内存 (RAM)', value: 'DDR5 默认板贴内存颗粒8GB（兼容16GB，可选配）' },
  { label: '存储', value: '1TB SSD' },
  { label: '操作系统', value: '支持国产银河麒麟、UOS系统' },
  { label: '显示屏', value: '1×15.6英寸 FHD (1920×1080)，300 nits（兼容高亮屏）' },
  { label: '触摸屏', value: '可选' },
  { label: '显卡', value: '集显' },
  { label: '输入设备', value: '工业级键盘，多点触控/防水设计触控板' },
  { label: 'USB接口', value: '2×USB 3.0 Type-A，2×USB 2.0 Type A' },
  { label: '显示接口', value: '1×HDMI 输出' },
  { label: '音频接口', value: '1×Mic&Line-out（3.5mm二合一接口）' },
  { label: '串口', value: '1×RS232' },
  { label: '网络接口', value: '2×RJ45 LAN 10M/100M/1000M 自适应以太网口' },
  { label: '内部接口', value: '1×SIM卡槽/1×4G 5G模块插槽/1×M.2插槽/3×RS232接口/1×GPS天线接口' },
  { label: '摄像头', value: '可选200W像素摄像头' },
  { label: '音频输出', value: '内置2×扬声器' },
  { label: '供电/电池', value: '120W适配器：AC输入100-240V，DC输出19V；锂离子电池，14.8V/10400mAh，典型续航时间6小时' },
  { label: '机械规格', value: '尺寸：375×287×37 mm (W×D×H)（不含包角）；颜色：黑色（可选银色）；重量：5.5kg' },
  { label: '防护等级', value: 'IP65（争取设计到IP67）' },
  { label: '工作环境', value: '工作温度：-20℃ ~ +45℃；存储温度：-40℃ ~ +70℃；工作湿度：5% - 90%，无凝露；存储湿度：5% - 95%，无凝露' },
  { label: '功能模块', value: '板载GPS/北斗/GLONASS模块（预留天线位置）；WIFI&蓝牙' },
  { label: '配件', value: '双层纸箱+防震内衬' },
];

const troubleshootItems = [
  {
    title: '无法开机 / 黑屏',
    content: '1. 检查电池电量是否充足，尝试连接适配器充电\n2. 检查电源适配器是否正常工作\n3. 长按电源键5秒强制关机后，再次尝试开机'
  },
  {
    title: '系统运行卡顿 / 发热',
    content: '1. 关闭不必要的后台应用程序\n2. 清理设备通风口灰尘\n3. 避免在高温环境下长时间使用'
  },
  {
    title: '网络连接故障',
    content: '1. 检查网线连接是否牢固\n2. 检查WIFI信号强度\n3. 重启网络适配器'
  },
  {
    title: '接口无法识别设备',
    content: '1. 检查设备驱动是否已安装\n2. 尝试更换其他设备测试接口\n3. 检查接口是否有物理损坏'
  }
];

// --- Main Component ---

const EPGD3000M: React.FC = () => {
  return (
    <>
      {/* --- Page 1: Cover & Overview --- */}
      <A4Page className="flex flex-col justify-center text-center" pageNumber={1}>
        <div className="flex-1 flex flex-col justify-center items-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">EPG-3000M</h1>
          <h2 className="text-3xl text-slate-600 mb-12">国产飞腾半加固笔记本</h2>
          
          {/* Product Image */}
          <div className="w-[80%] aspect-video bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center mb-12 overflow-hidden shadow-inner">
             <img src={frontViewImg} alt="EPG-3000M Device View" className="w-full h-full object-contain opacity-80" />
          </div>

          <div className="text-left w-full max-w-lg mx-auto">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">主要特点</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2"><Cpu size={16}/> 采用飞腾D3000M/8核处理器，主频2.3GHz</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16}/> IP65防护等级，适应恶劣环境</li>
                <li className="flex items-center gap-2"><Battery size={16}/> 14.8V/10400mAh大容量电池，典型续航6小时</li>
                <li className="flex items-center gap-2"><Network size={16}/> 板载GPS/北斗/GLONASS模块</li>
                <li className="flex items-center gap-2"><Monitor size={16}/> 15.6英寸FHD显示屏，支持高亮屏可选</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-auto text-slate-400 text-sm mb-3">
          发布日期: 2026年01月20日
        </div>
      </A4Page>

      {/* --- Page 2: Cover & Preface & Safety --- */}
      <A4Page id="preface" pageNumber={2}>
        <div className="flex flex-col h-full">
          {/* Cover Header */}
          <div className="text-center py-12 border-b-2 border-slate-100 dark:border-slate-700 mb-8">
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">EPG-3000M</h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-medium">国产飞腾半加固笔记本</p>
            <p className="text-gray-400 mt-4 text-sm">用户操作指南 V1.0</p>
          </div>

          <SectionTitle title="一、 前言" icon={<BookOpen size={24}/>} />
          <div className="text-sm text-black space-y-4 leading-relaxed">
            <p>
              <strong>1. 产品定位与核心价值：</strong><br/>
              国产飞腾半加固笔记本是一款专为工业环境、户外作业及恶劣场景设计的高性能加固笔记本。它集成了国产飞腾处理器、多系统支持以及丰富的接口配置，旨在为用户提供安全可靠、高性能的计算解决方案。
            </p>
            <p>
              <strong>2. 文档用途：</strong><br/>
              本手册旨在帮助用户快速了解产品的硬件规格、功能特性、操作方法及维护要点。请在使用前仔细阅读，以确保设备的安全运行与最佳性能。
            </p>
          </div>

          <SectionTitle title="二、 注意事项" icon={<ShieldAlert size={24}/>} />
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle size={16}/> 安全禁忌
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black">
                <li>严禁在易燃、易爆环境中使用本设备</li>
                <li>严禁私自拆卸或改装设备</li>
                <li>严禁使用非原装适配器充电</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-2">
                <ShieldCheck size={16}/> 维护建议
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black">
                <li>定期清理设备表面灰尘，保持通风口畅通</li>
                <li>避免在极端温度环境下长时间使用</li>
                <li>定期备份重要数据</li>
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
                 <img src={frontViewImg} className="w-full h-full object-contain opacity-80 rounded" />
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正视图</span>
            </div>
            <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                 <div className="text-gray-500 text-sm">图片占位</div>
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">背视图</span>
            </div>
            <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                 <div className="text-gray-500 text-sm">图片占位</div>
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">侧视图</span>
            </div>
            <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                 <div className="text-gray-500 text-sm">图片占位</div>
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">其他视图</span>
            </div>
        </div>
      </A4Page>

      {/* --- Page 4: Device Interface Layout --- */}
      <A4Page pageNumber={4}>
        <SectionHeader title="设备接口布局" icon={<HardDrive size={24} />} />
        <div className="grid grid-cols-1 gap-6">
             <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400">图片占位：背面接口布局图</div>
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">背面接口布局</h4>
                  <p className="text-sm text-gray-700">包含电源接口、网络接口、显示接口等主要功能接口</p>
                </div>
             </div>
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                   <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400">图片占位：正面/侧面接口布局图</div>
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">正面/侧面接口布局</h4>
                  <p className="text-sm text-gray-700">包含USB接口、音频接口、串口等常用接口</p>
                </div>
              </div>
        </div>
        
        <div className="flex-1"></div>
      </A4Page>

      {/* --- Page 5: System Logic & Connections --- */}
      <A4Page pageNumber={5}>
        <SectionHeader title="系统模块连接逻辑" icon={<Cpu size={24} />} />
        
        <div className="flex justify-center my-6">
          <div className="max-w-full max-h-[300px] bg-gray-100 flex items-center justify-center text-gray-400 p-4 rounded">
            图片占位：系统模块连接逻辑图
          </div>
        </div>

        <SectionHeader title="系统网络连接逻辑" icon={<Network size={24} />} />
        
        <div className="flex justify-center my-4">
          <div className="max-w-full max-h-[250px] bg-gray-100 flex items-center justify-center text-gray-400 p-4 rounded">
            图片占位：网络连接逻辑图
          </div>
        </div>
        
        <div className="mt-4 bg-blue-50 p-2 rounded border border-blue-100 text-sm text-blue-900">
            <h4 className="font-bold mb-2">网络拓扑说明</h4>
            <ul className="list-disc list-inside space-y-1">
                <li>支持有线以太网连接</li>
                <li>支持WIFI&蓝牙无线连接</li>
                <li>支持4G/5G模块扩展</li>
                <li>支持GPS/北斗/GLONASS定位</li>
            </ul>
        </div>
      </A4Page>

      {/* --- Page 6: Interface Instructions --- */}
      <A4Page pageNumber={6}>
        <SectionHeader title="界面说明与操作指南" icon={<Monitor size={24} />} />
        
        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">1. 主界面说明</h3>
            
            <div className="mb-4 pl-4">
              <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2"><Battery size={16} /> 电池状态显示</h4>
              <p className="text-sm text-gray-600">图标分为4格，每格代表25%电量，直观显示当前电池状态</p>
            </div>
            
            <div className="mb-4 pl-4">
              <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2"><Network size={16} /> 信号与网络显示</h4>
              <p className="text-sm text-gray-600">显示当前连接的通信链路类型，可以通过按键切换网络</p>
              
              <table className="w-full text-xs text-left border-collapse mt-3">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2 border">图标文字</th>
                        <th className="p-2 border">含义</th>
                        <th className="p-2 border">按键</th>
                    </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border">有线网络</td>
                    <td className="p-2 border">以太网连接</td>
                    <td className="p-2 border">FN+F1</td>
                  </tr>
                  <tr>
                    <td className="p-2 border">WIFI</td>
                    <td className="p-2 border">无线网络连接</td>
                    <td className="p-2 border">FN+F2</td>
                  </tr>
                  <tr>
                    <td className="p-2 border">蓝牙</td>
                    <td className="p-2 border">蓝牙设备连接</td>
                    <td className="p-2 border">FN+F3</td>
                  </tr>
                </tbody>
              </table>
            </div>
        </div>
        
        <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">2. 操作指南</h3>
            
            <div className="space-y-4 text-sm">
              <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong>电源开关</strong>
                <p className="mt-1">长按电源键3秒开机，长按5秒强制关机</p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong>接口使用</strong>
                <p className="mt-1">- USB接口：支持外接鼠标、键盘、存储设备等<br/>- HDMI接口：支持外接显示器<br/>- RJ45接口：支持有线网络连接<br/>- RS232串口：支持串口设备连接</p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-4 py-1">
                <strong>系统切换</strong>
                <p className="mt-1">支持国产银河麒麟、UOS系统，开机时按F12进入启动菜单选择系统</p>
              </div>
            </div>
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
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded text-sm text-yellow-800">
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
                             <td className="p-2 border">系统升级</td>
                             <td className="p-2 border">操作系统</td>
                             <td className="p-2 border">正版 银河麒麟桌面版V10</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">摄像头</td>
                             <td className="p-2 border"></td>
                             <td className="p-2 border">200W像素摄像头</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">存储扩展</td>
                             <td className="p-2 border">SSD扩展</td>
                             <td className="p-2 border">容量：2T；类型：2.5寸固态硬盘（支持7mm厚度硬盘）</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">显示选项</td>
                             <td className="p-2 border">高亮显示</td>
                             <td className="p-2 border">支持</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">显示选项</td>
                             <td className="p-2 border">触控屏幕</td>
                             <td className="p-2 border">支持</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">网络</td>
                             <td className="p-2 border">无线网络</td>
                             <td className="p-2 border">WIFI&蓝牙</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">开机LOGO定制</td>
                             <td className="p-2 border">支持格式：BMP/PNG；分辨率：1920×1080</td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">机身LOGO定制</td>
                             <td className="p-2 border">丝印/金属标贴</td>
                             <td className="p-2 border">尺寸：30×10mm（标准）</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">产品铭牌定制</td>
                             <td className="p-2 border">材质：金属/PVC/亚克力</td>
                             <td className="p-2 border">尺寸：50×30mm</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">包装定制</td>
                             <td className="p-2 border">定制说明书</td>
                             <td className="p-2 border">MOQ：10pcs</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">定制附件包</td>
                             <td className="p-2 border"></td>
                             <td className="p-2 border"></td>
                         </tr>
                         <tr>
                             <td className="p-2 border">定制服务</td>
                             <td className="p-2 border">颜色定制</td>
                             <td className="p-2 border">黑色/银色</td>
                             <td className="p-2 border"></td>
                         </tr>
                     </tbody>
                 </table>
        </div>

        <SectionTitle title="九、 售后服务" icon={<LifeBuoy size={24}/>} />
        <div className="text-sm text-black space-y-4 leading-relaxed">
            <div>
              <strong>保修说明：</strong><br/>
              - 设备整机保修1年<br/>
              - 电池保修6个月<br/>
              - 人为损坏不在保修范围内
            </div>
            <div>
              <strong>联系我们：</strong><br/>
              - 技术支持热线：400-XXXX-XXXX<br/>
              - 邮箱：support@example.com<br/>
              - 网站：www.example.com
            </div>
        </div>
      </A4Page>
    </>
  );
};

export default EPGD3000M;