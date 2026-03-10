import { Routes, Route} from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar.js';
import Home from './Pages/Home.js';
import Products from './Pages/Products.js';
import AddProduct from './Pages/AddProduct.js';
import ProductDetails from './Pages/ProductDetails.js';
import Navbar from './components/Navbar.js';
import EditeProduct from './Pages/Edit.js';
function App() {
  return (
    <div className="App">
      <Navbar />
      <div className='row'>
        <div className='col-2 sidebar'>
          <Sidebar />
        </div>
        <div className='col-10'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='products' element={<Products />} />
            <Route path='products/add' element={<AddProduct />} />
            <Route path='products/:productID' element={<ProductDetails />} />
            <Route path='edit/:productId' element={<EditeProduct />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
