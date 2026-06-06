import React from 'react'
import { getProducts } from '../api-services/productApi'
import ProductList from '../components/productlist/ProductList'
export const metadata = {

}
export default async function ProductServer() {
  metadata.title = "Products"
  metadata.description = "Browse our collection of products"

    let data = await getProducts()
  return (
    <div>
      <h1 className='text-3xl py-10 text-center'>Product</h1>

      <ProductList data={data}/>
    </div>
  )
}
