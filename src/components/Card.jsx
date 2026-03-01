import React from 'react'
import { useTheme } from '../ThemeContext'

const Card = () => {

  const { data } = useTheme()   // ✅ hook inside component

  console.log(data)

  return (
    <div>
      {data.map((item ,index)=>(
        <div key={index} className='w-[400px] h-[350px] bg-white border'>
          
          <div className='w-[200px] h-[200px]'>
            <img 
              src={item.image} 
              alt="" 
              className='w-full h-full object-cover'
            />
          </div>

          <div className='text-xl font-bold'>price : {item.price}</div>
          <div className='text-xl font-bold'>title : {item.title}</div>

        </div>
      ))}
    </div>
  )
}

export default Card