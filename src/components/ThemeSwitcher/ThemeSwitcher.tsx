'use client';

import { useTheme } from 'next-themes';
import Image from 'next/image';
import { useContext, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { DynamicIcon } from "lucide-react/dynamic"
export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <button
      className="w-[55px] rounded-full border-primary border overflow-hidden p-0.5 relative h-[28px] cursor-pointer"
    >
      <div className={`p-0.5 bg-primary rounded-full absolute transition-all duration-200 top-1/2 -translate-y-1/2 left-[31px]`} >
        <Sun className='text-on-primary' width={14} height={14} />
      </div>
    </button>
  )
    ;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-[55px] rounded-full border-primary border overflow-hidden p-0.5 relative h-[28px] hover:border-tertiary cursor-pointer"
    >
      <div className={`p-0.5 bg-primary rounded-full absolute transition-all duration-200 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'left-[4px]' : 'left-[31px]'}`} >
        {theme === 'dark' ?
          <Moon className='text-on-primary' width={14} height={14} /> :
          <Sun className='text-on-primary' width={14} height={14} />
        }
      </div>
    </button>
  );
}


export function ThemeSwitcherLite({ height = 28, width = 28, size = 15 }: { height?: number, width?: number, size?: number }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <button
      className="w-[35px] rounded-full border-primary border-0 overflow-hidden relative h-[35px] hover:border-tertiary cursor-pointer flex justify-center items-center"
    >
      <div className={`p-2 bg-primary rounded-full transition-all duration-200 text-on-primary`} >
        <Sun width={19} height={19} />
      </div>
    </button>
  )
    ;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-[35px] rounded-full border-primary border-0 overflow-hidden relative h-[35px] hover:border-tertiary cursor-pointer flex justify-center items-center"
    >
      <div className={`p-2 bg-on-surface/20 rounded-full transition-all duration-200 text-primary`} >
        <DynamicIcon name={theme === 'dark' ? "sun" : "moon"} width={19} height={19} />
      </div>
    </button>
  );
}