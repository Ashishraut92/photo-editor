import { Upload } from 'lucide-react'
import React from 'react'

const App = () => {
  return (
    <div className='flex justify-center items-center h-screen bg-[linear-gradient(289deg,_#00c6ff,_#0072ff,_hsl(311.0,_71.36827545669213%,_55.665681859264495%))]'>
      <div className='bg-white shadow-lg w-lg  rounded-lg hover:scale-120 duration-300 '>
      <Upload />
      Choose an Image
      </div>
    </div>
  )
}

export default App