import dayjs from 'dayjs';
import {useCallback, useEffect, useState} from 'react';
import {DragDropContext, Draggable, Droppable} from 'react-beautiful-dnd';
import {useImmer} from 'use-immer';
import {FlightItem, FlightObj, MoveParamItem} from '../../types/DragScale';
import styles from './index.module.scss';
function index() {
  const [placeNum, setPlaceNum] = useState({
    up: [],
    down: [],
  });
  /**
   * timeStart:开始的时间（1.1小时）
   * range:时间条占的范围;当前时段(秒)/1小时(秒)
   */
  const [upDatas, setUpDatas] = useImmer<FlightObj>({});
  const [downDatas, setDownDatas] = useImmer<FlightObj>({});
  useEffect(() => {
    let places: any = {up: [], down: []};
    let upDatas: any = {};
    let downDatas: any = {};
    for (let i = 0; i < 300; i++) {
      let num = 101 + i;
      let flights = [];
      for (let j = 0; j < 5; j++) {
        flights.push({
          id: num + j,
          text: 'f' + parseInt((Math.random() * 1000) as any) + j,
          timeStart: parseInt((Math.random() * 10) as any),
          range: Math.random() * 10,
        });
      }
      upDatas[num] = flights;
      places.up.push(num);
    }
    for (let i = 0; i < 5; i++) {
      let num = 101 + i;
      let flights = [];
      for (let j = 0; j < 5; j++) {
        flights.push({
          id: num + j,
          text: 'f' + parseInt((Math.random() * 1000) as any) + j,
          timeStart: parseInt((Math.random() * 15) as any),
          range: Math.random() * 5,
        });
      }
      downDatas[num] = flights;
      places.down.push(num);
    }
    setPlaceNum(places);
    setUpDatas(upDatas);
    setDownDatas(downDatas);
  }, []);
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
  const wheelFn = (e: {deltaY: any}) => {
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
  const onDragStart = () => {
    /*...*/
  };
  const onDragUpdate = () => {
    /*...*/
  };
  const onDragEnd = () => {
    // the only one that is required
  };
  return (
    <>
      <DragDropContext
        onDragStart={onDragStart}
        onDragUpdate={onDragUpdate}
        onDragEnd={onDragEnd}
      >
        <div className={styles.wrap}>
          <div
            className={styles.up_section}
            style={{width: timeOpts.width + 'px'}}
          >
            {placeNum.up.map((key: number, index: number) => (
              <Droppable droppableId={`${key}`} type="PERSON" key={`${key}`}>
                {(provided, snapshot) => {
                  return (
                    <div
                      ref={provided.innerRef}
                      className={styles.flight_row}
                      style={{
                        backgroundColor: snapshot.isDraggingOver
                          ? 'blue'
                          : 'grey',
                      }}
                      {...provided?.droppableProps}
                    >
                      <div className="row-inner">
                        {upDatas[key].map(
                          (cItem: FlightItem, cIndex: number) => {
                            return (
                              <Draggable
                                draggableId={`${cItem.id}`}
                                index={cIndex}
                                key={cItem.id}
                              >
                                {(provided, snapshot) => {
                                  return (
                                    <div
                                      ref={provided?.innerRef}
                                      {...provided?.draggableProps}
                                      {...provided?.dragHandleProps}
                                      className={styles.flight_item}
                                      style={{
                                        left:
                                          cItem.timeStart * timeOpts.size +
                                          'px',
                                        width:
                                          cItem.range * timeOpts.size + 'px',
                                      }}
                                    >
                                      {cItem.text}
                                    </div>
                                  );
                                }}
                              </Draggable>
                            );
                          }
                        )}
                      </div>
                      {provided.placeholder}
                    </div>
                  );
                }}
              </Droppable>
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
            {/* {placeNum.down.map((key: number, index: number) => (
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
            ))} */}
          </div>
        </div>
      </DragDropContext>
    </>
  );
}

export default index;
