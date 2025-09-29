import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from '../image/food.png'
import cartimg from '../image/cart.jpg'
import '../header/header.css'

function Header(){
    const { cartTotalQUantity } = useSelector((state)=>state.cart)
    let history = useHistory()

    const [searchTerm, setSearchTerm] = useState("")

    function AddCart(){
        history.push('/cart')
    }
    function Profile(){
        history.push('/profile')
    }
    function gotoHome(){
        history.push('/home')
    }
    function Logout(){
        history.push('/login')
    }

    function handleSearch(){
        if(searchTerm.trim() !== ""){
            history.push(`/alldish?search=${searchTerm}`)
        }
    }

    return(
        <div className="header">
            <img src={logo} className='logo' alt="logo" />

            <div>
              <input 
                 type='text' 
                 className="search-input" 
                 value={searchTerm}
                 onChange={(e)=>setSearchTerm(e.target.value)}
                 placeholder="Search food..."
              />
              <button onClick={handleSearch}>Search</button>
            </div>

            <div style={{position:'relative',width:'100px'}}>
              <button className="cart-button" onClick={AddCart}>
                <img src={cartimg} alt="cart"/>
              </button>
              <span className="msg"> {cartTotalQUantity}</span>
            </div>

            <button className="cart-button" onClick={gotoHome}>
              <p style={{color:"white",marginTop:'12px'}}>Home</p>
            </button>
            <button className="cart-button" onClick={Profile}>
              <p style={{color:"white",marginTop:'12px'}}>Profile</p>
            </button>  
            <button className="cart-button" onClick={Logout}>
              <p style={{color:"white",marginTop:'12px'}}>Log out</p>
            </button>  
        </div>
    )
}

export default Header