'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const language = useSelector((state: RootState) => state.language.current);
  
  return (
    <div dir={language === 'ur' ? 'rtl' : 'ltr'} className={language === 'ur' ? 'font-urdu' : 'font-sans'}>
      {children}
    </div>
  );
}
