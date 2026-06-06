import React from 'react';
import { notFound } from 'next/navigation';
import { getProductDetails } from '@/app/api-services/productApi';
import ProductDetailsInfo from '@/app/components/productlist/productDetails';
export let metadata = {}
export default async function ProductDetails({ params }) {
  metadata.title = "Product Details"
  metadata.description = "View detailed information about this product"

  const { pid } = await params;

  if (!/^\d+$/.test(pid)) {
    notFound();
  }

  let data;
  try {
    data = await getProductDetails(pid);
  } catch (err) {
    console.error('Failed to fetch product details:', err);
    if (err.response?.status === 404) {
      notFound();
    }
    return null;
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product not found</h2>
          <p className="mt-2 text-sm text-gray-500">The product you are looking for does not exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <ProductDetailsInfo data={data} />
  );
}
