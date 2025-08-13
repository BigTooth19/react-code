import Home from "@/views/Home";
import NoMatch from "@/views/NoMatch";
import { lazy } from "react";
import { useRoutes } from "react-router-dom";
const MultiLang = lazy(() => import("@/views/MultiLang"));
/** 拼装路由 */

function Elements() {
  const routers = [
    {
      path: "*",
      element: <NoMatch />,
    },
    {
      path: "/index",
      element: <Home />,
    },
    {
      path: "/i18next",
      title: "react-i18next",
      element: <MultiLang />,
    },
  ];
  return useRoutes(routers);
}

export default Elements;
