import { EChartsOption } from 'echarts';
/** 模块参数 */
export interface UiModuleType{
  id: string;
  params: any[];
  data: any;
}
/** 调用agent参数 */
export interface CallAgentDataType{
  [key:string]:any;
}
export interface CallAgentParams{
  data?: CallAgentDataType;
  [key:string]: any;
}
export interface CallAgentProps{
  type?: string;
  val?: string;
  data?: CallAgentDataType;
}
/** 航班详情参数 */
export interface FdetailParams{
  fid: string;
  fnum: string;
}
/** echarts图表 */
export interface EChartProps {
  options: EChartsOption;
  data?: any[];
  style?: React.CSSProperties;
  className?: string;
  theme?: 'light' | 'dark';
  loading?: boolean;
  onEvents?: Record<string, Function>;
}
/** 下拉选项 */
export interface SelectOptionType{
  label: string;
  value: string;
}
/** 权限类型 */
export interface SysAuthDataType{
  [key:string]: any;
}