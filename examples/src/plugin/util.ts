import { CallAgentParams, SysAuthDataType } from "@/types/common";
import dayjs from "dayjs";
import Cookies from "js-cookie";
import _ from "lodash";
/** cookie的截止日期 */
export const cookieExpire = 10;
/** 设置公共参数 */
export function setCommonParams(data:any) {
  let params = {
    lang: (Cookies.get('tam-lang') || 'en').toLocaleLowerCase()
  }
  if (typeof data === 'object') {
    params = _.defaultsDeep({}, data, params)
  }
  params = JSON.parse(JSON.stringify(params))
  
  return params
}
/** 复制对象 */
export function cloneObj(data: any){
  return JSON.parse(JSON.stringify(data))
}
/** 时间格式化 */
export function timeFormat({
  timeStamp,
  formatStr,
}: {
  timeStamp: number;
  formatStr: string;
}) {
  let str = '--';
  let day = '';
  if (timeStamp > 0) {
    const date = dayjs.unix(timeStamp);
    day = date.format('DD');
    str = date.format(formatStr);
    if (!formatStr.includes('D') && day !== dayjs().format('DD')) {
      str += `(${day})`;
    }
  }
  return str;
}
/** 获取数据类型 */
export function getType(data: any){
  const result = Object.prototype.toString.call(data);
  return result.match(/\[object (\S*)\]/)?.[1];
}
/** 匹配权限 */
export function checkAuth(sysAuth:SysAuthDataType,authKey: string) {
  return _.get(sysAuth, authKey) == 1;
}

/** 调用agent展示tips
 * type：1、正常  2、新增event  3，取消event  
 */
export function callAgentFn({type,objType,objVal,data,module,event}: CallAgentParams){
  const params: CallAgentParams = {
    system: "RMS",
    module: module || "Assign",
    type: type || 1
  }
  if(objType){
    params.objectType = objType;
    if(objType === 'FlightStatus'){
      params.objectType = 'Flight';
      params.objectKey = objType;
      params.objectValue = objVal;
    }
  }
  if(data){
    params.data = data;
  }
  if(event){
    params.event = event;
  }
  console.log('callAgentFn-params:',JSON.stringify(params))
  /** 调用Agent提示词 */
  window.AgenticUI.setPrompt(params)
}
