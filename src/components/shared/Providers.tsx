'use client';

import { Provider } from 'react-redux';
import { store } from '@/store/store';
import { LayoutWrapper } from './LayoutWrapper';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <LayoutWrapper>{children}</LayoutWrapper>
    </Provider>
  );
}
