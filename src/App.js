import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Restaurant from './pages/Restaurant'
import OrderConfirmed from './pages/OrderConfirmed'
import Cart from './components/Cart'

function App() {
  return (
    <div className="AppLayout">
      <main className="AppMain">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/order-confirmed" element={<OrderConfirmed />} />
        </Routes>
      </main>

      {/* Carrinho lateral global */}
      <Cart />
    </div>
  )
}

export default App