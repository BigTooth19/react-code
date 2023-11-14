import {MoveParamItem} from '@/types/DragScale';
import type {ReactElement} from 'react';
import {Droppable} from 'react-beautiful-dnd';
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

function DropItem({children}: PropItems) {
  return (
    <Droppable droppableId="droppable-1">
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          className={styles.flight_row}
          {...provided.droppableProps}
        >
          {children}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}
export default DropItem;
