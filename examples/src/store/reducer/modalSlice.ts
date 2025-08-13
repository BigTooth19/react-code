import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ModalState {
  modalIds: string[];
}

const initialState: ModalState = {
  modalIds: [],
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    addModal: (state, action: PayloadAction<string>) => {
      state.modalIds.push(action.payload);
    },
    removeModal: (state, action: PayloadAction<string>) => {
      state.modalIds = state.modalIds.filter(
        (modalId) => modalId !== action.payload
      );
    },
  },
});

export const { addModal, removeModal } = modalSlice.actions;
export default modalSlice.reducer;
