import dayjs from "dayjs";

/** 时间范围相关配置 */
export const timeConfig: {
  /** 时间轴开始、结束秒 */
  start: number;
  end: number;
  /** 时间滑动条开始-结束0-100 */
  slideStart: number;
  slideEnd: number;
  /** 每小时所占用的宽度 */
  size: number;
  /** 每小时划分块数 */
  split: number;
  /** 展示小时总数 */
  total: number;
  /** 展示秒数 */
  timeTotal: number;
} = {
  start: dayjs().hour(0).minute(0).second(0).unix(),
  end: dayjs().add(3,'days').hour(23).minute(59).second(59).unix(),
  slideStart: 10,
  slideEnd: 80,
  size: 138,
  split: 6,
  total: 24,
  timeTotal: 86400,
}
