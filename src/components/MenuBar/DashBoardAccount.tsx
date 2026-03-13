import { User } from 'lucide-react'
import React from 'react'
import ThemeSwitcher, { ThemeSwitcherLite } from '../ThemeSwitcher/ThemeSwitcher'
import Image from 'next/image'

export const DashboardAccount = () => {
  return (
    <div className='absolute right-0 top-3'>
      <div className='flex justify-between items-center p-2.5 rounded-full px-8 gap-4'>
        <div>
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  )
}
