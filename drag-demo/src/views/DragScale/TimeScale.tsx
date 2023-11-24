import {Slider} from 'antd';
import dayjs from 'dayjs';
import {useEffect, useState} from 'react';
import {useImmer} from 'use-immer';
import styles from './index.module.scss';
function TimeScale(props: any) {
  interface OptionItem {
    [key: string]: any;
  }
  const {start, end, slideStart, slideEnd, wrapWidth, scaleChange} = props;
  /** 时间对象 */
  const [timeOption, setTimeOption] = useImmer<OptionItem>({});
  useEffect(() => {
    setTimeOption(() => {
      let step = (end - start) / 100;
      let rangeStart = start + slideStart * step;
      let rangeEnd = start + slideEnd * step;
      return {step, range: [rangeStart, rangeEnd]};
    });
  }, [start, end]);
  function sliderChangeFn(value: any) {
    setTimeOption(datas => {
      datas.range = value;
      return datas;
    });
  }
  interface ScaleItem {
    key: number;
    time: string;
    date: string;
  }
  const [scaleStep, setScaleStep] = useState(3600);
  const [scales, setScales] = useImmer<ScaleItem[]>([]);
  useEffect(() => {
    let {range} = timeOption;
    if (range && range.length === 2) {
      let diff = (range[1] - range[0]) / 3600;
      let scaleStep = 3600;
      if (diff > 42) {
        scaleStep = 7200;
      }
      let datas: ScaleItem[] = [];
      for (let i = range[0]; i <= range[1]; i += scaleStep) {
        let key = range[0] + i;
        let timeUnix = dayjs.unix(key);
        let timeStr = timeUnix.format('HH:mm');
        let date = '';
        if (timeStr === '00:00') {
          date = timeUnix.format('MM-DD');
        }
        datas.push({key, time: timeStr, date});
      }
      setScaleStep(scaleStep);
      setScales(datas);
    }
  }, [timeOption.range, wrapWidth]);
  useEffect(() => {
    let hourNum = scaleStep / 3600;
    let scaleWidth = wrapWidth / (scales.length * hourNum);
    scaleChange(scaleWidth);
  }, [scales, wrapWidth]);
  //   /** 鼠标滚动事件 */
  //   const wheelFn = (e: {deltaY: any}) => {
  //     let deltaY = e.deltaY;
  //     let {size} = timeOpts;
  //     if (deltaY > 0 && size > 45) {
  //       size -= 5;
  //     } else if (deltaY < 0) {
  //       size += 5;
  //     }
  //     setTimeOpts(item => ({...item, size, width: size * timeOpts.total}));
  //   };
  //   return (
  //     <>

  //       <div className={styles.scale_section} onWheel={wheelFn}></div>
  //     </>
  //   );
  return (
    <>
      <div className={styles.scale_slider}>
        <Slider
          range
          value={timeOption.range}
          min={start}
          max={end}
          onChange={sliderChangeFn}
        />
      </div>
      <div className={styles.scale_section}>
        {scales.map(item => (
          <div
            key={`scale-item_${item.key}`}
            className={`scale-item ${item.date && 'date'}`}
          >
            <div className="line"></div>
            <div className="text">{item.date || item.time}</div>
          </div>
        ))}
      </div>
    </>
  );
}
export default TimeScale;
