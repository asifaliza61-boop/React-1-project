import { useState } from 'react'
import './App.css'
import Section1 from './components/Section1/Section1'
import Section2 from './components/section2/Section2'
import Section3 from './components/section3/Section3'
const products = [
  {
    id: 1,
    name: "Fresh Cucumbers",
    price: "$12.00",
    category: "Organic",
    description: "Crispy, cool, and farm-fresh cucumbers. Perfect for salads and detox water.",
    image: "https://plus.unsplash.com/premium_photo-1736798695799-1c00d0d0c93e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Pickle Delight",
    price: "$13.00",
    category: "Pickled",
    description: "Our signature dill pickles with a secret blend of spices and garlic.",
    image: "https://plus.unsplash.com/premium_photo-1736798696134-cdbd683b6fd7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Spring Vegetables",
    price: "$15.00",
    category: "Seasonal",
    description: "A hand-picked selection of the finest spring harvest from our 17-acre farm.",
    image: "https://plus.unsplash.com/premium_photo-1733941437819-1948f391599d?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Golden Pickles",
    price: "$18.00",
    category: "Premium",
    description: "Sweet and tangy bread-and-butter pickles with a beautiful golden hue.",
    image: "https://plus.unsplash.com/premium_photo-1736798696105-f77f4e496961?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Farm Fresh Mix",
    price: "$14.00",
    category: "Bundle",
    description: "A diverse mix of leafy greens and root vegetables for your daily nutrition.",
    image: "https://plus.unsplash.com/premium_photo-1734028701104-ef35d7975d1b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    name: "Natural Carrots",
    price: "$11.00",
    category: "Organic",
    description: "Crunchy, sweet, and bright orange carrots, grown without any chemicals.",
    image: "https://plus.unsplash.com/premium_photo-1734119809106-0f8022b1652e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Green Garden Pack",
    price: "$16.00",
    category: "Fresh",
    description: "The ultimate green lover's pack, featuring kale, spinach, and broccoli.",
    image: "https://plus.unsplash.com/premium_photo-1738099525250-aca6b9e46950?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    name: "Fresh Onion Set",
    price: "$9.00",
    category: "Pantry",
    description: "Sharp and flavorful onions, essential for every kitchen and every meal.",
    image: "https://plus.unsplash.com/premium_photo-1738099523795-d875ab167741?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 9,
    name: "Healthy Veg Box",
    price: "$20.00",
    category: "Best Seller",
    description: "Our large family-sized box containing a complete variety of seasonal veg.",
    image: "https://plus.unsplash.com/premium_photo-1738099523842-ad2cc52c75af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];


function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product, qty) => {
    if (qty === 0) return;

    const existingItem = cart.find(item => item.id === product.id)

    if (existingItem) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + qty }
          : item
      )
      setCart(updatedCart)
    } else {
      setCart([...cart, { ...product, qty }])
    }
  }

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id)
    setCart(updated)
  }

  return (
    <div>
      <Section1 cart={cart}/>
      <Section2 products={products} addToCart={addToCart} />
      <Section3 cart={cart} removeFromCart={removeFromCart} />
    </div>
  )
}

export default App
