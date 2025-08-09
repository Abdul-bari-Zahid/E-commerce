import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { FaUser } from 'react-icons/fa'
import { FaShoppingCart } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Modal from './Modal'
import Register from './Register'
import Login from './Login'
import { setSearchTerm } from '../redux/productSlice'

const Navbar = () => {
  const [isModelOpen, setIsModelOpen] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const [serach, setSearch] = useState()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleSearch = (e) =>{
e.preventDefault()
dispatch(setSearchTerm(serach))
navigate('/filter-data')
  }
  const openSignUp = () =>{
    setIsLogin(false)
    setIsModelOpen(true)
  }
  const openLogin = () =>{
    setIsLogin(true)
    setIsModelOpen(true)
  }
  const products = useSelector(state => state.cart.products);
  return (
    <nav className='bg-white shadow-md'>
       <div className='container mx-auto px-4 md:px-16 lg: py-4 flex justify-between items-center'>
          <div className='text-lg font-bold'>
             <Link to="/" className='bg-gray-50 px-2.5 py-2.5'>Fashion<b className='bg-white text-red-500 font-serif text-2xl mt-4.5'>X</b>Step</Link>
          </div>
          <div className='relative flex-1 mx-4'>
            <form onSubmit={handleSearch}>
                <input onChange={(e) => setSearch(e.target.value)} className='w-full border py-2 px-4' type="text" placeholder='Search Product...' />  
                <FaSearch className='absolute top-3 right-3 text-red-500'></FaSearch>
            </form>
          </div>
          <div className='flex items-center space-x-4'>
            <Link to="/cart" className='relative '><FaShoppingCart className='text-lg' />
            {/* {products.length > 0 ? products.length : <></>} */}
            {products.length > 0 && (
              <span className='absolute top-2 right-2 bg-red-500 text-white text-xs rounded-full px-1'>
                {products.length}
              </span>
            )}
            </Link>
          <button className='hidden md:block'
          onClick={()=> setIsModelOpen(true)}>
            Login | Register
          </button>  
          <button className='block md:hidden'>
            <FaUser />
          </button>
          </div>
        </div>  


        <div className='flex items-center justify-center space-x-10 py-4 text-sm font-bold'>
            <Link to="/" className='hover:underline'>
               Home
            </Link>
              <Link to="/shop " className='hover:underline'>
               SHOP
            </Link>
              <Link to="/" className='hover:underline'>
               Contact
            </Link>
              <Link to="/" className='hover:underline'>
               About 
            </Link>
        </div>
        <Modal isModelOpen={isModelOpen } setIsModelOpen={setIsModelOpen}>
          {isLogin ? <Login openSignUp={openSignUp}/> : <Register openLogin={openLogin}/>}
        </Modal>
    </nav>
  )
}

export default Navbar
