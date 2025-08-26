import React from 'react'

const Card = ({ title, description, btntext, input }) => {
    return (
        <div className='bg-white shadow-md rounded-lg p-4 space-y-3'>
            <h2 className='text-2xl font-bold'> {title}</h2>
            <p>{description}</p>
            <button className='bg-blue-500 text-white px-4 py-2 rounded'>
                <p>{btntext}</p>
                
            </button>

        </div>
    )
}

export default Card