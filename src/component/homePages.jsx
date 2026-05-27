import React, { useState, useEffect } from 'react'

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
import photo from "../assets/photo.png"
import hhhhh from "../assets/hhhhh.png"
import chair9 from "../assets/chair9.png"
import chair10 from "../assets/chair10.png"
import chair11 from "../assets/chair11.png"
import chair12 from "../assets/chair12.png"
import aaaaa from "../assets/aaaaa.jpg"
import ccccc from "../assets/ccccc.jpg"
import { TbTruckDelivery } from "react-icons/tb";
import { LuWalletMinimal } from "react-icons/lu";
import { CgSupport } from "react-icons/cg";
import { PiCreditCardLight } from "react-icons/pi";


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
        title: "Ana Grey Dining Chair",
        price: "$299.99",
    },
]
const FurnitureData = [

    {
        id: 9,
        Image: chair9,
        title: "Lounge Deep Chaise Lounge",
        price: "$299.99",
    },

    {
        id: 10,
        Image: chair10,
        title: "Polly Sand Brown Accent Chair",
        price: "$439.99",
    },
    {
        id: 11,
        Image: chair11,
        title: "Axis 2-Seat Sofa",
        price: "$239.99",
    },
    {
        id: 12,
        Image: chair12,
        title: "Medoc Swivel Chair",
        price: "$299.99",
    },


]
function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({
        days: 223,
        hours: 11,
        mins: 18,
        secs: 30
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
                if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
                if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };

                clearInterval(timer);
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="countdown-container">
            <div className="countdown-item">
                <span className="number">{timeLeft.days}</span>
                <span className="label">days</span>
            </div>
            <div className="countdown-item">
                <span className="number">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="label">hours</span>
            </div>
            <div className="countdown-item">
                <span className="number">{String(timeLeft.mins).padStart(2, '0')}</span>
                <span className="label">mins</span>
            </div>
            <div className="countdown-item">
                <span className="number">{String(timeLeft.secs).padStart(2, '0')}</span>
                <span className="label">secs</span>
                <button class="nottorious">shop the sale</button>
            </div>
            <div>

            </div>
        </div>
    );
}

function Home() {
    return (
        <div>
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-text">
                    <TbArmchair className="hero-icon" />
                    <p className="hero-p">Elevate Your Lifestyle <br /></p>
                </div>
                <div>
                    <p className="hero-text2">with Our Furniture </p>
                    <div className="hero-btn">
                        <p className="hero-text3">creations</p>
                        <button className="btn">Shop Now</button>
                    </div>
                </div>
            </div>

            {/* Banner Screenshot Grid */}
           <div className="hero-banner-container">
    <img 
      className="screenshot" 
      src="https://miniture-demo.myshopify.com/cdn/shop/files/m1_slide_02.jpg?v=1775301859&width=1800" 
      alt="Hero Banner" 
    />
</div>

            {/* Brand Logos Row */}
            <div className="arzona">
                <img className="bbbb" src={bbbbb} alt="Brand 1" />
                <img className="bbbb" src={barca} alt="Brand 2" />
                <img src={turkey} alt="Brand 3" />
            </div>

            {/* Kitchen Title Segment */}
            <h1 className='jay-z'>
                <p className="hero-p">you are in kitchen <span className="rrr">&#709;</span> </p>
            </h1>

            {/* Products Grid */}
            <div className="products">
                {products.map((product) => (
                    <div className="product" key={product.id}>
                        <img src={product.Image} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>{product.price}</p>
                        {product.rating && <p className="rating-1">Rating: {product.rating}</p>}
                    </div>
                ))}
            </div>

            {/* Call to Action Button row */}
            <div className="shop-all-wrapper">
                <button className="buffalo">shop all products</button>
            </div>

            {/* SIDE-BY-SIDE PROMO CONTENT WITH THE LAST IMAGE */}
            <div className="promo-flex-container">

                {/* Right Column: Your Last Image Asset */}
                <div className="promo-image-side">
                    <img src={photo} alt="Collection View Showcase" />
                </div>

                {/* Left Column: Text and Timer Details */}
                <div className="promo-details">
                    <span class="subtitle">limited time only</span>
                    <h2 className="main-title">The living room event up to 30% off</h2>
                    <p className="description-text">
                        Use this text to share information about your brand with your customers.
                        Describe a product, share announcements, or welcome customers to your store.
                    </p>

                    <CountdownTimer />
                </div>
            </div>
            <div class="pronoun">
                <img src={hhhhh} alt="Dining Room Showcase" />
            </div>
            <div>
                <h1 class="dortmund">Top Sellers</h1>
            </div>

            <div className="FurnitureData">
                {FurnitureData.map((item) => (
                    <div className="Furniture-item" key={item.id}>
                        <img src={item.Image} alt={item.title} />
                        <h3 className='chicago'>{item.title}</h3>
                        <p>{item.price}</p>
                        {item.rating && <p className="rating-1">Rating: {item.rating}</p>}
                    </div>




                ))}
            </div>
            <section class="promo-grid-section">
                <div class="promo-card">
                    <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m1_collection_01.jpg?v=1776220704&width=600" alt="The Personalization Shop" class="promo-img" />

                    <div class="floating-badge badge-top-left">
                        <span class="badge-subtitle">EVEN MORE SPECIAL</span>
                        <h2 class="badge-title">The Personalization Shop</h2>
                    </div>
                </div>

                <div class="promo-card">
                    <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m1_collection_02.jpg?v=1776220805&width=600" alt="New thyme hue" class="promo-img" />

                    <div class="floating-badge badge-bottom-left">
                        <span class="badge-subtitle">CRATE EXCLUSIVE</span>
                        <h2 class="badge-title">New thyme hue from le creuset</h2>
                    </div>
                </div>
            </section>
            <div className="yirdiz">
                <div className='pop'>
                    <div className="icon-box">
                        <TbTruckDelivery />
                    </div>
                    <div className="text-box">

                        <h3>Free Shipping</h3>
                        <p>Free Shipping for orders</p>
                    </div>
                </div>
                <div className='toronto'>

                    <div className="icon-box">

                        <LuWalletMinimal />
                    </div>
                    <div className="text-box">

                        <h3>Money Guarantee</h3>
                        <p>Within 30 days</p>
                    </div>
                </div>

                <div className='toronto'>
                    <div className="icon-box">
                        <CgSupport />
                    </div>
                    <div className="text-box">
                        <h3>Online Support</h3>
                        <p>24 hours a day, 7 days a week</p>
                    </div>
                </div>
                <div className='ice'>
                    {/* Box 1: Left Side (Icon) */}
                    <div className="icon-box">
                        <PiCreditCardLight />
                    </div>

                    {/* Box 2: Right Side (Text content) */}
                    <div className="text-box">
                        <h3>Flexible Payment</h3>
                        <p>Pay with Multiple Credit Cards</p>
                    </div>
                </div>


            </div>
            <section className="instagram-section-wrapper">
                {/* Left Side: Content Box */}
                <div className="instagram-text-side">
                    <h2 className="insta-heading">Instagram Shop</h2>
                    <p className="insta-paragraph">
                        Tag @miniture in your Instagram photos for <br />
                        a chance to be featured here.
                    </p>
                    <button className="insta-btn">Visit Our Instagram</button>
                </div>

                {/* Right Side: The 6-Image Grid */}
                <div className="instagram-grid-side">

                    {/* Card 1 (Tall Left) */}
                    <div className="insta-card tall-card-left">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_01.jpg?v=1776352023&width=400" alt="Interior 1" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                    {/* Card 2 (Wide Top Center) */}
                    <div className="insta-card wide-card-top">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_04.jpg?v=1776352023&width=400" alt="Interior 2" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                    {/* Card 3 (Tall Right) */}
                    <div className="insta-card tall-card-right">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_02.jpg?v=1776352023&width=400" alt="Interior 3" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                    {/* Card 4 (Small Bottom Left) */}
                    <div className="insta-card standard-card-bl">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_05.jpg?v=1776352023&width=400" alt="Interior 4" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                    {/* Card 5 (Tall Center Column) */}
                    <div className="insta-card tall-card-center">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_03.jpg?v=1776352023&width=400" alt="Interior 5" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                    {/* Card 6 (Small Bottom Right) */}
                    <div className="insta-card standard-card-br">
                        <img src="https://miniture-demo.myshopify.com/cdn/shop/files/m_ins_06.jpg?v=1776352023&width=400" alt="Interior 6" className="insta-img" />
                        <div className="insta-badge"><i className="fab fa-instagram"></i></div>
                    </div>

                </div>
            </section>

        </div>






    )
}



export default Home; 