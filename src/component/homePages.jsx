

import React from 'react'

import "../style.css/nav.css"
import { TbArmchair } from "react-icons/tb";
import screenshot from "../assets/screenshot.png"
import bbbbb from "../assets/bbbbb.png"
import barca from "../assets/barca.png"
import turkey from "../assets/turkey.png"
import { RxCrosshair1 } from 'react-icons/rx';
import { MdRateReview } from 'react-icons/md';
import chair1 from "../assets/chair1.jpg"
import chair2 from "../assets/chair2.jpg"
import chair3 from "../assets/chair3.jpg"
import chair4 from "../assets/chair4.jpg"
import chair5 from "../assets/chair5.jpg"
import chair6 from "../assets/chair6.jpg"
import chair7 from "../assets/chair7.jpg"
import chair8 from "../assets/chair8.jpg"

const products = [
    {
        id: 1,
        Image: chair1,
        title: "Ana Grey Dining Chair",
        price: "$299.99",
        rating: "5.0",

    },
    {
        id: 2,
        Image: chair2,
        title: "Natural Wood Dining Chair",
        price: "$299.99",




    },
    {
        id: 3,
        Image: chair3,
        title: "Paolo Black Wood Dining Chair",
        price: "$139.99",
        rating: "5.0",
    },
    {

        id: 4,
        Image: chair4,
        title: "Curved Back Dining Chair",
        price: "$129.99",

    },
    {

        id: 5,
        Image: chair5,
        title: "Pali Black Hardwood Dining Chair",
        price: "$139.99",

    },
    {

        id: 6,
        Image: chair6,
        title: "Paolo Natural Wood Dining Chair",
        price: "$299.99",

    },
    {

        id: 7,
        Image: chair7,
        title: "Muirfield Sculptural Metal Accent Chair",
        price: "$299.99",

    },
    {

        id: 8,
        Image: chair8,
        title: "Wells Renew Vegan Leather Chair",
        price: "$299.99",

    }











]













function Home() {
    return (

        <div>
            <div class="hero-section">
                <div class="hero-text">
                    < TbArmchair class="hero-icon" />
                    <p class="hero-p">Elevate Your Lifestyle <br />
                    </p>


                </div>
                <div >
                    <p class="hero-text2">with Our Furniture </p>

                    <div class="hero-btn">
                        <p class="hero-text3">creations</p>
                        <button class="btn">Shop Now</button>
                    </div>

                </div>

            </div>+
            <div>
                <img class="screenshot" src={screenshot} alt="Screenshot" />
            </div>
            <div class="arzona">
                <img class="bbbb" src={bbbbb} alt="Screenshot" />
                <img class="bbbb" src={barca} alt="screenshot" />
                <img src={turkey} alt="screenshot" />

            </div>

            <h1 className='jay-z'>
                    <p class="hero-p">you are in kitchen <span class="rrr">&#709;</span> </p>
                </h1>

            <div className="products">
                
                {products.map((product) => (
                    <div className="product" key={product.id}>
                        <img src={product.Image} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>{product.price}</p>
                        <p class="rating-1">Rating: {product.rating}</p>
                    </div>
                ))}
            </div>
        </div>

    )


}







export default Home;