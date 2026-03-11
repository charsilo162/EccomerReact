import { Header } from "../Component/Header"
// import { products } from "../../data/products"
import axios from "axios"
import { useEffect, useState } from "react"
export const HomePage = () => {
  const [products, setProducts] = useState([])
  const [Cart, setCart] = useState([])
  useEffect(() => {
      axios.get("/api/products")
  .then(resp => setProducts(resp.data))
      axios.get("/api/cart-items")
  .then(resp => setCart(resp.data))
  },[])

  // {console.log(Cart )}
  return (
    <>
      {/* Header */}
      <title>HOme Page</title>
      <Header cart={Cart}/>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-8 text-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {/* Card */}
          {products.map((product) => {
            // console.log(product);
            return (
              <div key={product.id} className="bg-white rounded-lg p-4 shadow">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded"
                />

                <h3 className="mt-3 text-sm font-medium">
                  {product.name}
                </h3>

                <div className="flex items-center text-green-600 text-sm mt-1">
                 <img src={`images/ratings/rating-${product.rating.stars * 10}.png`}/>
                  <span className="text-gray-500 ml-2">{product.rating.count}</span>
                </div>

                <p className="mt-2 font-bold">${(product.priceCents / 100 ).toFixed(2)}</p>

                <select className="mt-2 w-16 border rounded px-2 py-1">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                </select>

                <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded">
                  Add to Cart
                </button>
              </div>
            )


          })}


        </div>
      </main>
    </>
  )
}