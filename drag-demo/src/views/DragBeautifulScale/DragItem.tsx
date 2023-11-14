function DropItem({provided, item, isDragging}: any) {
  return (
    <div style={{paddingBottom: '8px'}}>
      <div
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        ref={provided.innerRef}
        style={provided.draggableProps.style}
        className={`item ${isDragging ? 'is-dragging' : ''}`}
      >
        {item.text}
      </div>
    </div>
  );
}
export default DropItem;
