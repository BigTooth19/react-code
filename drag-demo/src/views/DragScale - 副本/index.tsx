import {useSize} from 'ahooks';
import {Slider} from 'antd';
import dayjs from 'dayjs';
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {DndProvider} from 'react-dnd';
import {HTML5Backend} from 'react-dnd-html5-backend';
import {Virtuoso} from 'react-virtuoso';
import {useImmer} from 'use-immer';
import {Timeline} from 'vis-timeline/standalone';
import 'vis-timeline/styles/vis-timeline-graph2d.css';
import {FlightItem, FlightObj, MoveParamItem} from '../../types/DragScale';
import DragItem from './DragItem';
import DropItem from './DropItem';
import {timeConfig} from './config';
import styles from './index.module.scss';
let timeline: Timeline | null = null;
function index() {
  const wrapRef = useRef(null);
  const wrapSize = useSize(wrapRef);
  const [placeNum, setPlaceNum] = useImmer({
    handle: [],
    unhandle: [],
  });
  /**
   * timeStart:开始的时间（1.1小时）
   * range:时间条占的范围;当前时段(秒)/1小时(秒)
   */
  const [handleDatas, setHandleDatas] = useImmer<FlightObj>({});
  const [unhandleDatas, setUnhandleDatas] = useImmer<FlightObj>({});
  useEffect(() => {
    let places: any = {handle: [], unhandle: []};
    let handleDatas: any = {};
    let unhandleDatas: any = {};
    for (let i = 0; i < 3000; i++) {
      let num = 101 + '' + i;
      let flights = [];
      for (let j = 0; j < 5; j++) {
        flights.push({
          id: num + '' + j,
          text: 'f' + parseInt((Math.random() * 1000) as any) + j,
          timeStart: parseInt((Math.random() * 15) as any),
          range: Math.random() * 2,
        });
      }
      handleDatas[num] = flights;
      places.handle.push(num);
    }
    for (let i = 0; i < 5; i++) {
      let num = 101 + '' + i;
      let flights = [];
      for (let j = 0; j < 5; j++) {
        flights.push({
          id: num + '' + j,
          text: 'f' + parseInt((Math.random() * 1000) as any) + j,
          timeStart: parseInt((Math.random() * 15) as any),
          range: Math.random() * 5,
        });
      }
      unhandleDatas[num] = flights;
      places.unhandle.push(num);
    }
    setPlaceNum(places);
    setHandleDatas(handleDatas);
    setUnhandleDatas(unhandleDatas);
  }, []);
  /** 默认生成时间刻度 */
  interface ScaleItem {
    [key: number]: string;
  }
  const [scales, setScales] = useState<ScaleItem>({});
  useEffect(() => {
    let times: ScaleItem = {};
    for (let i = 0; i < 24; i++) {
      let key = timeConfig.start + i * 3600;
      times[key] = dayjs.unix(key).format('HHmm');
    }
    setScales(times);
  }, []);
  /** 时间对象 */
  const [timeOpts, setTimeOpts] = useImmer({
    start: timeConfig.start, // 当天开始时间
    end: timeConfig.end,
    size: timeConfig.size, // 1h所占大小
    slideStart: timeConfig.slideStart,
    slideEnd: timeConfig.slideEnd,
    split: timeConfig.split, // 刻度间隔
    width: timeConfig.size * timeConfig.total, // 刻度及列表的宽度
    total: timeConfig.total,
    slideRange: timeConfig.slideEnd - timeConfig.slideStart,
  });
  useEffect(() => {
    setTimeOpts(datas => {
      let {slideStart, slideEnd} = datas;
      let wrapWidth = wrapSize?.width || 1920;
      console.log(slideStart, slideEnd);
    });
  }, [timeOpts.slideStart, timeOpts.slideEnd, wrapSize]);
  /** 鼠标滚动事件 */
  const wheelFn = (e: {deltaY: any}) => {
    let deltaY = e.deltaY;
    let {size} = timeOpts;
    if (deltaY > 0 && size > 45) {
      size -= 5;
    } else if (deltaY < 0) {
      size += 5;
    }
    setTimeOpts(item => ({...item, size, width: size * timeOpts.total}));
  };
  /** 拖动完成后调用的方法 */
  const moveCard = useCallback(
    ({data, dragRowKey, hoverRowKey, dragIndex, dataType}: MoveParamItem) => {
      if (dataType === 'up') {
        setHandleDatas(item => {
          item[dragRowKey].splice(dragIndex, 1);
          item[hoverRowKey].push(data);
        });
      } else if (dataType === 'down') {
        setUnhandleDatas(item => {
          item[dragRowKey].splice(dragIndex, 1);
        });
        setHandleDatas(item => {
          item[hoverRowKey].push(data);
        });
      }
    },
    []
  );

  useLayoutEffect(() => {
    let timeContainer = document.getElementById('timeContainer');
    if (!timeline) {
      timeline = new Timeline(timeContainer as any, [], {
        orientation: 'bottom',
        start: timeOpts.start,
        end: timeOpts.end,
        showCurrentTime: true,
        format: {
          minorLabels: {day: 'MM-DD'},
          majorLabels: {day: 'HH:mm'},
        },
      });
    }
  }, [timeOpts.start, timeOpts.end]);

  return (
    <>
      <DndProvider backend={HTML5Backend}>
        <div className={styles.wrap} ref={wrapRef}>
          <div
            className={styles.handle_section}
            style={{width: timeOpts.width + 'px'}}
          >
            <Virtuoso
              style={{height: '100%'}}
              data={placeNum.handle}
              itemContent={(index: number, key: number) => (
                <DropItem rowKey={key} rowIndex={index} moveCard={moveCard}>
                  <div className="row-inner">
                    {handleDatas[key].map(
                      (cItem: FlightItem, cIndex: number) => {
                        return (
                          <DragItem
                            key={`up_${key}_${cItem.id}`}
                            data={cItem}
                            dataType="up"
                            rowKey={key}
                            rowIndex={index}
                            index={cIndex}
                            size={timeOpts.size}
                          ></DragItem>
                        );
                      }
                    )}
                  </div>
                </DropItem>
              )}
            />
          </div>
          <div
            className={styles.unhandle_section}
            style={{width: timeOpts.width + 'px'}}
          >
            {placeNum.unhandle.map((key: number, index: number) => (
              <div className={styles.flight_row} key={`down_row_${key}`}>
                {unhandleDatas[key].map((cItem: FlightItem, cIndex: number) => {
                  return (
                    <DragItem
                      key={`down_${key}_${cItem.id}`}
                      data={cItem}
                      dataType="down"
                      rowKey={key}
                      rowIndex={index}
                      index={cIndex}
                      size={timeOpts.size}
                    ></DragItem>
                  );
                })}
              </div>
            ))}
          </div>
          <div className={styles.scale_slider}>
            <Slider range defaultValue={[0, 100]} min={0} max={100} />
          </div>
          <div id="timeContainer" className={styles.vis_timeline}></div>
          <div className={styles.scale_section} onWheel={wheelFn}>
            {Object.keys(scales).map(key => {
              let lineArr = [];
              for (let i = 0; i < timeOpts.split; i++) {
                lineArr.push(
                  <span className="line" key={`${key}_line_${i}`}></span>
                );
              }
              return (
                <div
                  key={`scale-item_${key}`}
                  className="scale-item"
                  style={{width: timeOpts.size + 'px'}}
                >
                  <span className="text">
                    {scales[key as unknown as number]}
                  </span>
                  {lineArr}
                </div>
              );
            })}
          </div>
        </div>
      </DndProvider>
    </>
  );
}

export default index;
