import {FlightItem} from '@/types/DragScale';
import {useMemo, useRef} from 'react';
import {useDrag} from 'react-dnd';
import styles from './index.module.scss';

const ItemType = 'card';
export interface CardProps {
  data: FlightItem;
  dataType: string;
  rowKey: number;
  rowIndex: number;
  index: number;
  size: number;
}

interface DragItem {
  index: number;
  id: string;
  type: string;
}
interface DropResult {
  allowedDropEffect: string;
  dropEffect: string;
  name: string;
}

function DragItem({data, dataType, rowKey, rowIndex, index, size}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [{isDragging}, drag] = useDrag(() => {
    return {
      type: ItemType,
      canDrag: !data.disabled,
      item: () => {
        return {
          data,
          rowKey,
          rowIndex,
          index,
          dataType,
        };
      },
      collect: (monitor: any) => ({
        isDragging: monitor.isDragging(),
      }),
    };
  });

  const opacity = isDragging ? 0.6 : 1;
  drag(ref);

  const style = {
    border: '1px dashed gray',
    padding: '0.5rem 1rem',
    marginBottom: '.5rem',
    backgroundColor: 'white',
    cursor: 'move',
  };
  const containerStyle = useMemo(
    () => ({
      ...style,
      opacity: isDragging ? 0.5 : 1,
      cursor: data.disabled ? 'default' : 'move',
      backgroundColor: data.disabled ? '#ddd' : 'white',
      left: data.timeStart * size + 'px',
      width: data.range * size + 'px',
    }),
    [isDragging, data, size]
  );
  return (
    <div
      ref={ref}
      className={styles.flight_item}
      style={{...containerStyle, opacity}}
      data-handler-id={`${rowKey}_${data.id}`}
    >
      {data.text}
    </div>
  );
}
export default DragItem;
