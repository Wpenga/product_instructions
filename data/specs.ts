export interface SpecItem {
  label: string;
  value: string;
}

export const hardwareSpecs: SpecItem[] = [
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

export const troubleshootItems = [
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
