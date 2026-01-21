import React from 'react';
import { Printer, Cpu, Battery, Monitor, HardDrive, Network, Settings, Gamepad2, ShieldCheck, Router, BookOpen, ShieldAlert, AlertTriangle, LifeBuoy } from 'lucide-react';
// 导入所有需要的图片文件
import cmian from '../docs/T-1000S-C271/img/C面丝印.jpg';
import leftJiekou from '../docs/T-1000S-C271/img/左侧接口丝印.jpg';
import zhengBMian from '../docs/T-1000S-C271/img/正B面.jpg';
import zhengMian from '../docs/T-1000S-C271/img/正面.png';
import hegai1 from '../docs/T-1000S-C271/img/合盖1.jpg';
import hegai2 from '../docs/T-1000S-C271/img/合盖2.jpg';
import wangluo from '../docs/T-1000S-C271/img/网络.png';
import firstPageImg from '../docs/T-1000S-C271/img/正面.png';
import mokuai from '../docs/T-1000S-C271/img/关键模块逻辑图.png';
// 占位符图片路径
// const firstPageImg = '/placeholder.png';
const ceshi = '/placeholder.png';
const houshi = '/placeholder.png';
const jiekou = '/placeholder.png';
// const mokuai = '/placeholder.png';
// const wangluo = '/placeholder.png';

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
        <span>T-1000S 应急通信橇(二代)</span>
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
  { label: '型号', value: 'T-1000S' },
  { label: '产品名称', value: '应急通信橇(二代)' },
  { label: 'CPU', value: 'RK3588' },
  { label: '内存 (RAM)', value: '8G' },
  { label: '存储', value: '128G' },
  { label: '操作系统', value: '安卓系统' },
  { label: '显示屏', value: '15.6英寸 FHD (1920×1080), 1000 nits亮度, 多点电容触摸屏' },
  // { label: '显卡', value: '-' },
  // { label: '输入设备', value: '键盘、触控板' },
  { label: 'USB接口', value: '2×USB Type-A' },
  { label: '显示接口', value: '4×HDMI 输入, 1×HDMI 输出' },
  { label: '音频接口', value: '1×3.5mm 输入、1×卡农复合接口（配鹅颈麦）、1×3.5mm 输出' },
  { label: '网络接口', value: '2×RJ45 LAN 10M/100M/1000M 自适应以太网口\n1×RJ45 WAN（卫星接入口）\n2×WIFI SMA天线接口' },
  { label: '其他接口', value: '1×DCIN\n3×SIM卡座' },
  { label: '旋钮', value: '1×喇叭控制旋钮' },
  { label: '功能模块', value: '三卡5G聚合路由器, 1×WAN+1xUSB 4G dongle（外置）\n8口千兆交换机 ×2（内网/专网）\n4口HDMI 切换器*1\n支持多卫星定位\n内置1080P 摄像头\n内置扬声器' },
  { label: '电源适配器', value: '120W适配器：AC输入100-240V，DC输出19V' },
  { label: '电池', value: '锂离子电池，14.8V/20000mAh' },
  { label: '尺寸', value: '465 mm×400 mm×190 mm' },
  { label: '重量', value: '12kg以内' },
  { label: '工作温度', value: '0°C ~ +45°C' },
  { label: '存储温度', value: '-20°C ~ +60°C' },
  { label: '湿度', value: '5% - 90%，无凝露' },
];

const troubleshootItems = [
  {
    title: '无法开机 / 黑屏',
    content: '1. 检查电源适配器是否正常连接\n2. 检查电池是否电量充足\n3. 长按电源键10秒强制重启'
  },
  {
    title: '系统运行卡顿 / 发热',
    content: '1. 关闭不必要的后台应用\n2. 检查设备是否处于高温环境\n3. 重启设备释放内存'
  },
  {
    title: '网络连接故障',
    content: '1. 检查SIM卡是否正确插入\n2. 检查信号强度\n3. 检查网络设置是否正确'
  },
  {
    title: '接口无法识别设备',
    content: '1. 检查接口是否有灰尘或异物\n2. 检查连接线是否损坏\n3. 重启设备后重试'
  }
];

// --- Main Component ---

const T1000SC271: React.FC = () => {
  return (
    <>
      {/* --- Page 1: Cover & Overview --- */}
      <A4Page className="flex flex-col justify-center text-center" pageNumber={1}>
        <div className="flex-1 flex flex-col justify-center items-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">T-1000S</h1>
          <h2 className="text-3xl text-slate-600 mb-12">应急通信橇(二代)</h2>
          
          {/* Product Image */}
          <div className="w-[80%] aspect-video bg-[#f3f4f6] rounded-lg border-2 border-gray-200 flex items-center justify-center mb-12 overflow-hidden shadow-inner">
             <img src={firstPageImg} alt="T-1000S Device View" className="w-full h-full object-contain opacity-80" />
          </div>

          <div className="text-left w-full max-w-lg mx-auto">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">主要特点</h3>
              <ul className="space-y-2 text-slate-700">
                {/* <li className="flex items-center gap-2"><Cpu size={16}/> 全新设计，箱子可以另选</li> */}
                <li className="flex items-center gap-2"><Network size={16}/> 三卡5G聚合路由器，支持5路聚合</li>
                <li className="flex items-center gap-2"><Battery size={16}/> 支持多卫星定位，6个月以上独立续航</li>
                <li className="flex items-center gap-2"><Monitor size={16}/> 15.6英寸 FHD触摸屏，1000 nits高亮度</li>
                <li className="flex items-center gap-2"><HardDrive size={16}/> 8G内存 + 128G存储</li>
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
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">T-1000S</h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-medium">应急通信橇(二代)</p>
            <p className="text-gray-400 mt-4 text-sm">用户操作指南 V1.0</p>
          </div>

          <SectionTitle title="一、 前言" icon={<BookOpen size={24}/>} />
          <div className="text-sm text-black  space-y-4 leading-relaxed">
            <p>
              <strong>1. 产品定位与核心价值：</strong><br/>
              T-1000S 应急通信橇(二代)是一款专为应急通信、现场指挥及远程协作设计的便携式终端产品。它集成了三卡5G聚合通信、北斗定位、音视频采集传输等核心功能，旨在为用户提供可靠的应急通信解决方案，确保在复杂环境下的通信畅通。
            </p>
            <p>
              <strong>2. 文档用途：</strong><br/>
              本手册旨在帮助用户快速了解产品的功能特性、硬件规格、操作方法及故障排查。请在使用前仔细阅读，以确保设备的安全运行与最佳性能。
            </p>
          </div>

          <SectionTitle title="二、 注意事项" icon={<ShieldAlert size={24}/>} />
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
              <h4 className="font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle size={16}/> 安全禁忌
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>严禁在易燃易爆环境中使用本设备</li>
                <li>严禁擅自拆卸设备外壳，以免损坏内部组件</li>
                <li>严禁使用非原厂适配器供电</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-2">
                <ShieldCheck size={16}/> 维护建议
              </h4>
              <ul className="list-disc list-inside space-y-1 text-black ">
                <li>定期检查设备接口是否有灰尘或异物</li>
                <li>避免设备长时间暴露在高温、潮湿环境中</li>
                <li>定期备份设备内重要数据</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-auto border-t pt-4 text-xs text-gray-500">
          </div>
        </div>
      </A4Page>

      {/* --- Page 3: Hardware Specifications --- */}
      <A4Page pageNumber={3}>
        <SectionHeader title="三、硬件规格参数" icon={<Settings size={24} />} />
        
        <div className="border border-gray-300 rounded-lg overflow-hidden mb-8">
          {hardwareSpecs.map((spec, index) => (
            <SpecRow key={index} label={spec.label} value={spec.value} isEven={index % 2 === 0} />
          ))}
        </div>

        <SectionHeader title="四、产品外观视图" icon={<Monitor size={24} />} />
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                 <img src={zhengBMian} className="w-full h-full object-contain opacity-80 rounded" />
                 <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正B面</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={zhengMian} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">正面</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={hegai1} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">合盖1</span>
            </div>
             <div className="aspect-[4/3] bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center relative p-2">
                  <img src={hegai2} className="w-full h-full object-contain opacity-80 rounded" />
                  <span className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-xs font-semibold text-gray-600">合盖2</span>
            </div>
        </div>
      </A4Page>

      {/* --- Page 4: Device Interface Layout --- */}
      <A4Page pageNumber={4}>
        <SectionHeader title="五、设备接口布局" icon={<HardDrive size={24} />} />
        <div className="grid grid-cols-1 gap-6">
             {/* <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <img src={jiekou} alt="背面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">背面接口说明</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                    <li>RJ45 LAN/WAN接口：用于连接有线网络</li>
                    <li>天线接口：用于连接5G/4G/WiFi天线</li>
                    <li>电源接口：DC 19V电源输入</li>
                  </ul>
                </div>
             </div> */}
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                   <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <img src={cmian} alt="C面接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">C面接口说明</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                    <li>视频切换按键：切换4个HDMI IN视频源</li>
                    <li>储物仓：存放鹅颈麦和适配器</li>
                    <li>开关：开关机设备</li>
                    <li>3.5接口：音频输入/输出</li>
                    <li>喇叭控制旋钮：调节扬声器音量</li>
                  </ul>
                </div>
              </div>
              <div className="border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                   <p className="text-gray-500 mb-2 font-mono text-sm text-center">
                  <img src={leftJiekou} alt="左侧接口示意图" className="w-full h-full object-contain opacity-80 rounded" />
                </p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">左侧接口说明</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
        
                    <li>HDMI输入/输出：用于视频信号传输</li>
                    <li>USB接口：用于连接外部设备</li>
                    <li>电源接口：用于连接适配器充电</li>
                    <li>SIM卡座：用于插入SIM卡</li>
                    <li>USB DONGLE：用于连接USB DONGLE</li>
                    <li>内网交换机：LAN*8</li>
                    <li>外网交换机：LAN*8</li>
                    <li>路由器接口：WAN*1、LAN*2</li>
                  </ul>
                </div>
              </div>
        </div>
        <div className="flex-1"></div>
      </A4Page>

      {/* --- Page 5: System Logic & Connections --- */}
      <A4Page pageNumber={5}>
        <SectionHeader title="六、系统模块连接逻辑" icon={<Cpu size={24} />} />
        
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

        <SectionHeader title="七、系统网络连接逻辑" icon={<Router size={24} />} />
        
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
                <li>5G天线内置，支持接三张SIM卡</li>
                <li>WiFi天线外置</li>
                <li>LAN口连接内部设备，WAN口连接卫星</li>
                <li>8口千兆交换机区分内网和专网</li>
            </ul>
        </div>
      </A4Page>

      {/* --- Page 6: Operation & Interface --- */}
      <A4Page pageNumber={6}>
        {/* <SectionHeader title="界面说明与操作指南" icon={<Monitor size={24} />} />
        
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
                             <td className="p-2 border">5G聚合</td>
                             <td className="p-2 border">当前使用三卡5G聚合网络</td>
                             <td className="p-2 border">网络切换键</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">WiFi</td>
                             <td className="p-2 border">当前使用WiFi网络</td>
                             <td className="p-2 border">WiFi开关</td>
                         </tr>
                         <tr>
                             <td className="p-2 border">卫星</td>
                             <td className="p-2 border">当前使用卫星网络</td>
                             <td className="p-2 border">卫星切换键</td>
                         </tr>
                     </tbody>
                </table>
        </div> */}

        <SectionHeader title="八、操作指南" icon={<Gamepad2 size={24} />} />
        <div className="space-y-4 text-gray-700 text-sm flex-shrink-0">
            <div className="border-l-4 border-blue-500 pl-4 py-1 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">1. 开机与关机</strong>
                <p className="mt-1">
                    1. 开机：按下电源键，等待设备启动<br/>
                    2. 关机：长按电源键3秒，选择关机选项<br/>
                    3. 重启：长按电源键3秒，选择重启选项
                </p>
            </div>
            
             <div className="border-l-4 border-blue-500 pl-4 py-1 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">2. 网络连接设置</strong>
                <p className="mt-1">
                    1. 5G网络：插入SIM卡后再开机，可在路由后台中查看信号强度<br/>
                    2. WiFi网络：进入设置→网络→WiFi，选择可用网络并输入密码<br/>
                    3. WAN网络：连接网线后，在网络设置中需关闭WIFI连接
                </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-3 py-4 page-break-inside-avoid">
                <strong className="text-lg text-gray-900">3. HDMI切换器使用</strong>
                <p className="mt-1">
                    1. HDMI IN接入视频源<br/>
                    2. 点击切换按键<br/>
                    3. 查看接入视频
                </p>
            </div>
        </div>
      </A4Page>

      {/* --- Page 7: Troubleshooting --- */}
      <A4Page pageNumber={7}>
        <div id="troubleshoot" className="mt-12">
          <SectionTitle title="九、故障排查方向" icon={<LifeBuoy size={24}/>} />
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

      {/* --- Page 8: After-sales --- */}
      {/* <A4Page pageNumber={8}>
        <SectionTitle title="九、 售后支持" icon={<ShieldCheck size={24}/>} />
        <div className="space-y-2 text-sm">
            <p><strong>保修期限：</strong> 主机保修 12 个月，电池保修 6 个月。</p>
            <p><strong>保修范围：</strong> 非人为损坏的硬件故障。</p>
            <p><strong>售后热线：</strong> 400-xxx-xxxx</p>
            <p><strong>技术支持邮箱：</strong> support@example.com</p>
            <p><strong>官网：</strong> www.example.com</p>
        </div>
      </A4Page> */}
    </>
  );
};

export default T1000SC271;