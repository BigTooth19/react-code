/** 航班列表 */
export interface FlightItem {
  id: number;
  text: string;
  /** timeStart:开始的时间（如1.1小时） */
  timeStart: number;
  /** range:时间条占的范围(如2.2小时);当前时段(秒)/1小时(秒) */
  range: number;
  disabled?: boolean;
}
/** 机位列表 */
export interface FlightObj {
  [key: number]: FlightItem[];
}
/** 拖动方法参数 */
export interface MoveParamItem {
  data: FlightItem;
  /** 拖拽行的key */
  dragRowKey: number;
  /** 放下行的key */
  hoverRowKey: number;
  /** 拖拽元素索引 */
  dragIndex: number;
  /** 改变信息模块:up|down */
  dataType: string;
}
