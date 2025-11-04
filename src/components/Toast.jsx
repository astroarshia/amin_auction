import React from 'react'

export default function Toast({ type='info', text='' }){
  const bg = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-indigo-500';
  return (
    <div className={`fixed left-4 bottom-6 ${bg} text-white px-4 py-2 rounded-md shadow-lg`}>
      {text}
    </div>
  )
}
 