import {lazy} from 'react';
import {useRoutes} from 'react-router-dom';

const DragScale = lazy(() => import('@/views/DragScale'));
const DragBeautifulScale = lazy(() => import('@/views/DragBeautifulScale'));
function Elements() {
  const routers = [
    {path: '/drag', element: <DragScale />},
    {path: '/', element: <DragBeautifulScale />},
  ];
  return useRoutes(routers);
}
export default Elements;
