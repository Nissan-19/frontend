import React from 'react'

const App = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 900,
      inStock: true,
    },
    {
      id: 2,
      name: "Phone",
      price: 600,
      inStock: true,
    },
    {
      id: 3,
      name: "Headphones",
      price: 120,
      inStock: false,
    },
    {
      id: 4,
      name: "Keyboard",
      price: 80,
      inStock: true,
    },
  ];

  const productNames = products.map((product)=> product.name);//creat a new array with only product names
     
  const inStockProducts = products.filter((product)=> product.inStock === true)// to filter products in stocks

  const selectdProductId= 2;

  const selectedProduct = products.find((product)=>product.id === selectdProductId)
  // to find a product by id
  return (
    <div>
      <h1> Map product names</h1>

      <ul>{productNames.map((productName)=>(
        <li key={productName}>{productName}</li>
      ))}</ul>

      <h2> Products inStock</h2>
      <ul>{inStockProducts.map((product)=>(
        <li key={product.id}>{product.name} {product.price}</li>
      ))}</ul>

      <h2>Selected Product</h2>

      <p>Name: {selectedProduct.name}</p>
      <p>Price: €{selectedProduct.price}</p>
      <p>In Stock: {selectedProduct.inStock ? "Yes" : "No"}</p>

      
    </div>
  )
}

export default App