对@dnd-kit 安装包的修改，还需要安装@dnd-kit/core

## 所修改内容

在 DndContext 上添加了两个属性：

### 1. autoScrollDirection

- 值：不传；vertical-垂直自动滚动；horizontal-水平自动滚动
- 作用：自动滚动方向，控制自动滚动时，只滚动设置的方向

### 2. autoScrollInterval

- 值：不传；数字
- 作用：滚动定时刷新

### 3. autoScrollSpeed

- 值：不传；数字
- 作用：滚动速度
