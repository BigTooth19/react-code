import {App} from 'antd';
import axios, {AxiosInstance} from 'axios';

type Error = string | {message: string; [key: string]: string};
let request: AxiosInstance;
export default function AxiosService() {
  const {message} = App.useApp();
  // 记录和显示错误
  function errorLog(error: Error) {
    // 打印到控制台
    if (process.env.NODE_ENV === 'development') {
      // console.log(error);
    }
    const msg = typeof error === 'string' ? error : error.message;
    if (msg) {
      // 显示提示
      message.error(msg);
    }
  }

  const getBaseURL = () =>
    process.env.NODE_ENV === 'development' ? '/api' : '/api';

  request = axios.create({
    // baseURL,
    timeout: 30 * 1000,
    headers: {
      'Content-Type': 'application/json',
    },
    transformRequest: [
      (data: any) => {
        return JSON.stringify(data);
      },
    ],
  });
  // 请求拦截器
  request.interceptors.request.use(
    config => {
      config.baseURL = getBaseURL();
      const {method} = config;
      if (method !== 'get') {
        // 处理导出
        if (config.data?.axiosExportFile) {
          config.responseType = 'blob';
          delete config.data.axiosExportFile;
        }
      }
      return config;
    },
    error => {
      // 发送失败
      console.log(error);
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  request.interceptors.response.use(
    async response => {
      // dataAxios 是 axios 返回数据中的 data
      const {data, status, config} = response;
      const {code, msg} = data;
      switch (status) {
        case 200:
          if (code === 0 || config.responseType === 'blob') {
            return data;
          }
          if (code === 401) {
            errorLog('未授权，请登录');
            setTimeout(() => {
              location.href = '/';
            }, 1000);
            return Promise.reject(new Error('未授权，请登录'));
          }
          errorLog(msg || '发生错误');
          return Promise.reject(new Error(msg || '发生错误'));
        default:
          errorLog(msg || '发生错误');
          return Promise.reject(new Error(msg || '发生错误'));
      }
    },
    error => {
      if (error && error.response) {
        switch (error.response.status) {
          case 400:
            error.message = '请求错误';
            break;
          case 401:
            error.message = '未授权，请登录';
            break;
          case 403:
            error.message = '拒绝访问';
            break;
          case 404:
            error.message = '请求地址出错';
            break;
          case 408:
            error.message = '请求超时';
            break;
          case 500:
            error.message = '服务器内部错误';
            break;
          case 501:
            error.message = '服务未实现';
            break;
          case 502:
            error.message = '网关错误';
            break;
          case 503:
            error.message = '服务不可用';
            break;
          case 504:
            error.message = '网关超时';
            break;
          case 505:
            error.message = 'HTTP版本不受支持';
            break;
          default:
            error.message = `连接错误${error.response.status}`;
            break;
        }
      }

      /**
       * 被取消的请求返回
       * {
       *  code: "ERR_CANCELED"
       *  message: "canceled"
       *  name: "CanceledError"
       * }
       */
      if (error.code !== 'ERR_CANCELED') {
        errorLog(error);
      }
      return Promise.reject(error);
    }
  );

  return null;
}
export {request};
