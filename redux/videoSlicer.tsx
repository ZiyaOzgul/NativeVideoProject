import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  name: string;
}

const initialState: InitialState = {
  name: "ziya",
};

export const videoSlicer = createSlice({
  name: "video",
  initialState: initialState,
  reducers: {},
});

export default videoSlicer.reducer;
