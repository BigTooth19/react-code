import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  /** 主题:'white' | 'black' */
  model: string;
  /** 语言 */
  lang: string;
}

const initialState: AppState = {
  model: "black",
  lang: "zh-CN",
};

export const Config = createSlice({
  name: "theme",
  // createSlice 将从 initialState 参数推断出状态类型 需要将initialState类型export,否则ts(4023)
  initialState,
  reducers: {
    setLang: (state, action: PayloadAction<string>) => {
      state.lang = action.payload;
    },
    setModel: (state, action: PayloadAction<string>) => {
      state.model = action.payload;
    },
  },
});

export const { setLang, setModel } = Config.actions;

export default Config.reducer;
