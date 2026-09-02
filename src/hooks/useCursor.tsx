import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { CursorMode } from '../types/lookbook';

interface CursorContextType {
  cursorMode: CursorMode;
  cursorLabel: string;
  setCursor: (mode: CursorMode, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorMode: 'default',
  cursorLabel: '',
  setCursor: () => {},
  resetCursor: () => {},
});

export const CursorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');

  const setCursor = (mode: CursorMode, label = '') => {
    setCursorMode(mode);
    setCursorLabel(label);
  };

  const resetCursor = () => {
    setCursorMode('default');
    setCursorLabel('');
  };

  return (
    <CursorContext.Provider value={{ cursorMode, cursorLabel, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
