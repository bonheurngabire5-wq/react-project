
// import react from "react";
// import { IoIosSearch } from "react-icons/io";
// import { MdOutlinePersonOutline } from "react-icons/md";
// import { MdOutlineShoppingBag } from "react-icons/md";
import React from 'react'
import { IoMdSearch } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";
import { AiOutlineShopping } from "react-icons/ai";
import "../style.css/nav.css"


function Navbar() {
    return (



        <div>
            <div class='nav-container'>
                <div>
                    <p class="abt">miniture</p>
                </div>
                <ul class="nav">
                    <li><a href="/Home">Home &#709;</a></li>

                    <a href="/catalog">Catalog &#709;</a>
                    <a href="/pages">Pages &#709;</a>
                    <li><a href="/Blog" class="nav-link">Blog</a></li>
                    <li><a href="/Contact" class="nav-link">Contact</a></li>

                </ul>
                <div class="nav-icons">

                    <IoMdSearch class="nav-link" />
                    <IoPersonOutline class="nav-link" />
                    <AiOutlineShopping class="nav-link" />

                </div>
            </div>

          
        </div>

        
    )


}
export default Navbar;


