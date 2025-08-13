import { App } from "antd";
import axios, { AxiosInstance } from "axios";
import { setCommonParams } from "./util";

type Error = string | { message: string; [key: string]: string };

let request: AxiosInstance;
let formRequest: AxiosInstance;

export interface ResType<T = unknown> {
  code: number;
  msg: string;
  data: T;
}

export default function AxiosService() {
  const { message } = App.useApp();
  const getBaseURL = () =>
    process.env.NODE_ENV === "development" ? "/api" : "/";
  // 记录和显示错误
  function errorLog(error: Error) {
    // 打印到控制台
    if (process.env.NODE_ENV === "development") {
      // console.log(error);
    }
    const msg = typeof error === "string" ? error : error.message;
    if (msg) {
      // 显示提示
      message.error(msg);
    }
  }
  /** 参数类型为application/json的post请求 */
  request = axios.create({
    // baseURL,
    timeout: 30 * 1000,
    headers: {
      "Content-Type": "application/json",
    },
    transformRequest: [
      (data) => {
        return JSON.stringify(data);
      },
    ],
  });
  // 请求拦截器
  request.interceptors.request.use(
    (config) => {
      config.baseURL = getBaseURL();
      const { method } = config;
      if (method === "get") {
        config.params = setCommonParams(config.params);
      } else {
        // 处理导出
        if (config.data?.axiosExportFile) {
          config.responseType = "blob";
          delete config.data.axiosExportFile;
        }
        config.data = setCommonParams(config.data);
      }
      return config;
    },
    (error) => {
      // 发送失败
      console.log(error);
      return Promise.reject(error);
    }
  );
  // 响应拦截器
  request.interceptors.response.use(
    (response) => {
      const { data, status } = response;
      if (status !== 200) {
        return console.error(response);
      } else {
        return data;
      }
    },
    (error) => {
      console.log("err" + error);
      return Promise.reject(error);
    }
  );
  /** 参数类型为form-data的post请求 */
  formRequest = axios.create({
    // baseURL,
    timeout: 30 * 1000,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    },
  });
  // 请求拦截器
  formRequest.interceptors.request.use(
    (config) => {
      config.baseURL = getBaseURL();
      const { method } = config;
      if (method === "get") {
        config.params = setCommonParams(config.params);
      } else {
        // 处理导出
        if (config.data?.axiosExportFile) {
          config.responseType = "blob";
          delete config.data.axiosExportFile;
        }
        config.data = setCommonParams(config.data);
      }
      return config;
    },
    (error) => {
      // 发送失败
      console.log(error);
      return Promise.reject(error);
    }
  );
  // 响应拦截器
  formRequest.interceptors.response.use(
    (response) => {
      const { data, status } = response;
      if (status !== 200) {
        return console.error(response);
      } else {
        return data;
      }
    },
    (error) => {
      console.log("err" + error);
      return Promise.reject(error);
    }
  );
  return null;
}
export { formRequest, request };
