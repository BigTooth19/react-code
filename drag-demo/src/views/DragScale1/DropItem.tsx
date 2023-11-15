import {MoveParamItem} from '@/types/DragScale';
import type {ReactElement} from 'react';
import {useRef} from 'react';
import {XYCoord, useDrop} from 'react-dnd';
import styles from './index.module.scss';

const ItemType = 'card';
interface PropItems {
  rowKey: number;
  rowIndex: number;
  children: ReactElement;
  moveCard: ({
    data,
    dragRowKey,
    hoverRowKey,
    dragIndex,
    dataType,
  }: MoveParamItem) => void;
}

interface DragItem {
  index: number;
  id: string;
  type: string;
}

function DropItem({rowKey, rowIndex, moveCard, children}: PropItems) {
  const ref = useRef<HTMLDivElement>(null);

  const [collectedProps, drop] = useDrop(() => ({
    accept: 'card',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item, monitor) {
      // console.log('hover-item:', item, 'monitor:', monitor);
    },
    drop(item: any, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.rowIndex;
      const hoverIndex = rowIndex;
      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }
      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect();

      // Get vertical middle
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      // Determine mouse position
      const clientOffset = monitor.getClientOffset();

      // Get pixels to the top
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;
      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%

      // Dragging downwards
      // if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
      //   return;
      // }

      // // Dragging upwards
      // if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
      //   return;
      // }
      // Time to actually perform the action
      moveCard({
        data: item.data,
        dragRowKey: item.rowKey,
        hoverRowKey: rowKey,
        dragIndex: item.index,
        dataType: item.dataType,
      });

      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
    },
  }));
  /** 绑定放置元素 */
  drop(ref);
  return (
    <div ref={ref} className={styles.flight_row}>
      {children}
    </div>
  );
}
export default DropItem;
