import {lazy} from 'react';
import {useRoutes} from 'react-router-dom';

const DragScale = lazy(() => import('@/views/DragScale'));
const DragBeautifulScale = lazy(() => import('@/views/DragBeautifulScale'));
function Elements() {
  const routers = [
    {path: '/', element: <DragScale />},
    {path: '/drag', element: <DragBeautifulScale />},
  ];
  return useRoutes(routers);
}
export default Elements;
