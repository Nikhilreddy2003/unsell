import React from "react";
import { Link, Outlet } from "react-router-dom";
function Shop(){

    return(
        <><h1>Shop</h1>
        
            <Link to="/shop/men">Men</Link>
            <Link to="/shop/women">Women</Link>
            <Link to="/shop/kids">Kids</Link>
    
        <Outlet/>
        </>
    )
}
export default Shop;
