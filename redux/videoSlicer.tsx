import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  selectedCharacter:
    | "midra"
    | "melina"
    | "margit"
    | "godrick"
    | "ranni"
    | "radahn"
    | "malenia"
    | "godfrey"
    | "marika"
    | "alexander"
    | "fia"
    | undefined;
}

const initialState: InitialState = {
  selectedCharacter: undefined,
};

export const videoSlicer = createSlice({
  name: "video",
  initialState: initialState,
  reducers: {
    setSelectedCharacter: (state, action) => {
      state.selectedCharacter = action.payload;
    },
  },
});

export default videoSlicer.reducer;

export const { setSelectedCharacter } = videoSlicer.actions;
