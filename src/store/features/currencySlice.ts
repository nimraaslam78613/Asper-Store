import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CurrencyState {
  code: string;
  name: string;
  symbol: string;
  rate: number; // 1 PKR = rate in this currency
  flag: string;
}

const initialState: CurrencyState = {
  code: 'PKR',
  name: 'Pakistan',
  symbol: 'Rs.',
  rate: 1,
  flag: 'pk',
};

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<CurrencyState>) => {
      return action.payload;
    },
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;
