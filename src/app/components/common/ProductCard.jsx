import React from 'react'
import Link from 'next/link'
export default function ProductCard({ data }) {
  if (!data) {
    return null
  }

  const { id, title, description, price, thumbnail } = data

  return (
    <figure className='bg-white rounded-lg shadow-md p-4'>
      <img src={thumbnail} alt={title} className='h-60 w-full object-cover rounded-lg' />
      <h3 className='text-2xl py-3 font-semibold'>{title} <span className='text-lg font-normal text-slate-500'>${price}</span></h3>
      <p className='text-sm text-slate-600'>{description}</p>
      <button className='mt-4 rounded-lg bg-black px-4 py-2 text-white transition hover:bg-slate-800'><Link href={`/product-server/${id}`}>Read More</Link></button>
    </figure>
  )
}
