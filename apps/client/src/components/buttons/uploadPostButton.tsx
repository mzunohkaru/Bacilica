import React from 'react'
import { Square } from 'lucide-react'
import { largeFont } from '@/app/fonts/googleFonts'

const UploadPostButton = () => {
  return (
    <div
      className={`border-white border-2 rounded-xl h-[20vh] flex flex-row justify-center items-center space-x-4 ${largeFont.className}`}
    >
      <div className='self-center relative w-48 inset-0 mt-8'>
      </div>
      <p>post new article</p>
          <div className="animate-pulse bg-cyan-300 opacity-50 w-16 h-16 rounded-full blur-xl">
      <div className="relative z-10 bg-white p-2 rounded-md">
          <Square className='w-12 h-12 text-blue-500' />
        </div>
        </div>
    </div>
  )
}

export default UploadPostButton
