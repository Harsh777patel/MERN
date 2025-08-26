import React from 'react'

const MyButton = ({children}) => {
  return (
    <button className='bg-black p-2 rounded-lg text-white hover:bg-gray-800'>
        {children}
    </button>
  )
}

export default MyButton