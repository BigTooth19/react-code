import {lazy} from 'react';
import {useRoutes} from 'react-router';

const DragScale = lazy(() => import('@/views/DragScale'));
function Elements() {
  const routers = [{path: '/', element: <DragScale />}];
  return useRoutes(routers);
}
export default Elements;
