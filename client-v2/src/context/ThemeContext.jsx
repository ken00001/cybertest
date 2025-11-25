
import { createContext, useState, useContext } from 'react';
export const ThemeContext=createContext();
export function ThemeProvider({children}){
  const [dark,setDark]=useState(false);
  return (
    <ThemeContext.Provider value={{dark,setDark}}>
      <div className={dark?'dark bg-slate-900 text-white':'bg-white text-black'}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
export const useTheme=()=>useContext(ThemeContext);
