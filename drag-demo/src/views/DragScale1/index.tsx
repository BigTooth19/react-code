import dayjs from 'dayjs';
import {useCallback, useEffect, useState} from 'react';
import {DndProvider} from 'react-dnd';
import {HTML5Backend} from 'react-dnd-html5-backend';
import {useImmer} from 'use-immer';
import {FlightItem, FlightObj, MoveParamItem} from '../../types/DragScale';
import DragItem from './DragItem';
import DropItem from './DropItem';
import styles from './index.module.scss';
function index() {
  const placeNum = {
    up: [1101, 1102, 1103],
    down: [2101, 2102, 2103],
  };
  /**
   * timeStart:开始的时间（1.1小时）
   * range:时间条占的范围;当前时段(秒)/1小时(秒)
   */
  const [upDatas, setUpDatas] = useImmer<FlightObj>({
    1101: [
      {id: 11011, text: '1abab', timeStart: 3, range: 1.2},
      {id: 11012, text: '1cdcd', timeStart: 10, range: 0.5},
    ],
    1102: [{id: 11022, text: '2abab', timeStart: 4, range: 0.7}],
    1103: [{id: 11033, text: '3abab', timeStart: 7, range: 2.5}],
  });
  const [downDatas, setDownDatas] = useImmer<FlightObj>({
    2101: [
      {id: 21011, text: '1abab', disabled: true, timeStart: 20, range: 2.8},
      {id: 21012, text: '1cdcd', disabled: true, timeStart: 7, range: 1},
    ],
    2102: [{id: 21022, text: '2abab', timeStart: 12, range: 1}],
    2103: [{id: 21033, text: '3abab', timeStart: 15, range: 4}],
  });

  /** 时间对象 */
  const [timeOpts, setTimeOpts] = useState({
    start: dayjs().hour(0).minute(0).second(0).unix(), // 当天开始时间
    size: 138, // 1h所占大小
    split: 6, // 刻度间隔
    width: 138 * 24, // 刻度及列表的宽度
  });
  interface ScaleItem {
    [key: number]: string;
  }
  const [scales, setScales] = useState<ScaleItem>({});
  useEffect(() => {
    let times: ScaleItem = {};
    for (let i = 0; i < 24; i++) {
      let key = timeOpts.start + i * 3600;
      times[key] = dayjs.unix(key).format('HHmm');
    }
    setScales(times);
  }, [timeOpts.start]);
  /** 鼠标滚动事件 */
  const wheelFn = e => {
    let deltaY = e.deltaY;
    let {size} = timeOpts;
    if (deltaY > 0 && size > 45) {
      size -= 5;
    } else if (deltaY < 0) {
      size += 5;
    }
    setTimeOpts(item => ({...item, size, width: size * 24}));
  };
  /** 拖动完成后调用的方法 */
  const moveCard = useCallback(
    ({data, dragRowKey, hoverRowKey, dragIndex, dataType}: MoveParamItem) => {
      if (dataType === 'up') {
        setUpDatas(item => {
          item[dragRowKey].splice(dragIndex, 1);
          item[hoverRowKey].splice(0, 0, data);
        });
      } else if (dataType === 'down') {
        setDownDatas(item => {
          item[dragRowKey].splice(dragIndex, 1);
        });
        setUpDatas(item => {
          item[hoverRowKey].splice(0, 0, data);
        });
      }
    },
    []
  );
  return (
    <>
      <DndProvider backend={HTML5Backend}>
        <div className={styles.wrap}>
          <div
            className={styles.up_section}
            style={{width: timeOpts.width + 'px'}}
          >
            {placeNum.up.map((key: number, index: number) => (
              <DropItem
                key={`up_row_${key}`}
                rowKey={key}
                rowIndex={index}
                moveCard={moveCard}
              >
                <div className="row-inner">
                  {upDatas[key].map((cItem: FlightItem, cIndex: number) => {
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
                  })}
                </div>
              </DropItem>
            ))}
          </div>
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
          <div
            className={styles.down_section}
            style={{width: timeOpts.width + 'px'}}
          >
            {placeNum.down.map((key: number, index: number) => (
              <div className={styles.flight_row} key={`down_row_${key}`}>
                {downDatas[key].map((cItem: FlightItem, cIndex: number) => {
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
        </div>
      </DndProvider>
    </>
  );
}

export default index;
