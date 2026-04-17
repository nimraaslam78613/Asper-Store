import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LanguageState {
  current: 'en' | 'ur';
}

const initialState: LanguageState = {
  current: 'en',
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<'en' | 'ur'>) {
      state.current = action.payload;
    },
    toggleLanguage(state) {
      state.current = state.current === 'en' ? 'ur' : 'en';
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
