import { StyleProvider } from "@ant-design/cssinjs";
import { App as AntApp, ConfigProvider, theme } from "antd";
import "antd/dist/reset.css";
import "dayjs/locale/zh-cn";
import { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter as Router } from "react-router-dom";
import App from "./App.tsx";
import "./assets/styles/index.scss";
import "./assets/styles/variable.scss";
import "./i18n";

import Cookies from "js-cookie";
import { loadLocale, loadLocaleParam } from "./plugin/antdLocale.ts";
import { useAppSelector } from "./store/hooks.ts";
import allStore from "./store/index";

// 主题切换
const { darkAlgorithm, defaultAlgorithm } = theme;
const tokenColors = {
  white: {
    colorBgContainer: "#fff",
    colorBorder: "#C3C3C3",
    colorPrimary: "#429EE5",
  },
  black: {
    colorBgContainer: "#3d3d46",
    colorBorder: "#696973",
    colorPrimary: "#0283FF",
  },
};
function MainPage() {
  const model = useAppSelector((store) => store.config.model);

  const [locale, setLocale] = useState<any>(null);
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      document.cookie =
        "beta_rms_pvg_user_auth=FCaSS39wXb5IR1cM4BHKNQTdonHEcHOZaqrggrXPSyztWMc6Lh8MczoOAk8Ku2moFrgwstt7GmFz3sRmcQpPABH39a7Rs8%2BnIbS22CQDAC295aSufoL1MKftZTthnLMtJUQEhrxm%2BiQ%2FL7CCsFCgC4MfIgOCAVs906Dldi8G2Tx3JAEwsxJyDX8sjIHRcMtP0MAyncK2mKIVNhscG8i8Xz1O012qDiA6u%2Fsn8lQIdTNj%2FkBdyoKxP%2FdnuVaGdCBHFFXZp8CZQNToPhi4jG1i8CsZTl1yH4mttQuEeLRcRMwRoeSdRv91MRpZ8AP9r7ONvkJkYs3o7uanW5FlZN8AlA%3D%3D";
      document.cookie = "beta_rms_pvg_user_default_airport=PVG";
    }
  }, []);
  /** 设置主题 */
  useEffect(() => {
    const rootEle = document.documentElement;
    if (rootEle) {
      rootEle.className = model;
    }
  }, [model]);
  useEffect(() => {
    /** antd、dayjs加载语言 */
    loadLocale((Cookies.get("lang") || "zh-CN") as loadLocaleParam).then(
      (localeData) => {
        setLocale(localeData.antd);
      }
    );
  }, []);
  return (
    <ConfigProvider
      locale={locale}
      componentSize="middle"
      theme={{
        token: {
          ...tokenColors[model],
          borderRadius: 2,
          colorIcon: "#A0A7B4",
        },
        algorithm: model === "black" ? darkAlgorithm : defaultAlgorithm,
      }}
    >
      <StyleProvider hashPriority="high">
        <AntApp>
          <Router>
            <App />
          </Router>
        </AntApp>
      </StyleProvider>
    </ConfigProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={allStore}>
    <MainPage />
  </Provider>
);
