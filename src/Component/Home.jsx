import React from 'react'
import "./Home.css";
import { MdOutlinePlayCircle } from "react-icons/md";
import { IoIosArrowForward } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { RiShoppingBag4Line } from "react-icons/ri";
import { FiSearch } from "react-icons/fi";
import { RiShoppingBagLine } from "react-icons/ri";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import Navbar from './Navbar';


const Home = () => {
  return (

    <div className='main-sec'>

    <Navbar />


    <section className='bg-image'>
    <div className='line1'>   
    <div className='sub-line'>
   <h1 className='heading'>Earth's Exhale</h1>
   <p className='para'>"Earth's Exhale" symbolizes the purity and vitality of Earth's natural environment and its essential role in sustaining life.</p>
   <div className='btn-line'> 
   <button className='buynow'>Buy Now</button>
   <MdOutlinePlayCircle className='playbtn' />
   <p className='demo'>Live Demo</p>
   </div>
   </div>

    <div className='card-container'>
        <div className='glass-card'>
        <img className='plant-img'
        src='\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 3 (1).png'
        alt="Aglaonema"/>

        <div className="card-content">
          <p className="category">Indoor Plant</p>
          <div className="title-row">
            <h2>Aglaonema plant</h2>
            <IoIosArrowForward className='arrow-icon'/>
          </div>
          <button className="buy-btn">Buy Now</button>
        </div>

        <div className="pagination">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
    </div>
    </div>


    <div className='line2'>
     <div className='card'>
      <div className="user-info">
        <img 
          src="\src\assets\Images\unsplash_3TLl_97HNJo.png" 
          alt="Ronnie Hamill" 
          className="avatar" 
        /> 
        <div className="user-details">
          <h3>Ronnie Hamill</h3>
          <div className="stars">
            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
          </div>
        </div>
      </div>
      <p className="review-text">
        I can't express how thrilled I am with my new natural plants! 
        They bring such a fresh and vibrant energy to my home.
      </p>
    </div>  
    </div>


<div className='line2'>
<h1 className='mid-heading'>Our Trendy plants</h1>
<div className='blur-card'>
<div className='plant'>
<img src='\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(20) 1.png'
className='green-plant'
alt='green-plant'/>    
</div>
<div className='detail'>
<h3 className='main-heading'>For Your Desks Decorations</h3>    
<p className='about'>I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
<p className='price'>Rs. 599/-</p>
<div className='explore'>
<button className='explore-btn'>Explore</button>
<button className='shop-bag'><RiShoppingBag4Line /></button>
</div>
</div>
</div>
</div>


<div className='line3'>
<div className='blur-card'>
<div className='detail1'>
<h3 className='main-heading'>For Your Desks Decorations</h3>    
<p className='about'>I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
<p className='price'>Rs. 599/-</p>
<div className='explore'>
<button className='explore-btn'>Explore</button>
<button className='shop-bag'><RiShoppingBag4Line /></button>
</div>
</div>    
<div className='plant'>
<img src='\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(20) 2 (1).png'
className='green-plant1'
alt='green-plant'/>    
</div>
</div>
</div>
</section>



<section className='sec2'>
<div className='line4'>
<h1 className='mid-heading'>Our Top Selling Plants</h1>
<div className="card-wrapper">
<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 3.png" 
            alt="aglaonema" 
            className="plant-img1" 
          />
        </div>
      <div className="aglaonema-info">
          <h2>Aglaonema plant</h2>
          <p>The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 300/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>

<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(20) 1.png"
            alt="Plantain Lilies" 
            className="plant-img2" 
          />
        </div>
      <div className="cactus-info">
          <h2>Plantain Lilies</h2>
          <p>Hostas are primarily grown for their lush, decorative leaves, which come in awide variety of shapes, sizes,</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 380/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>

<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 2 (1).png" 
            alt="Cactus" 
            className="plant-img3" 
          />
        </div>
      <div className="cactus-info">
          <h2>Cactus</h2>
          <p>It is known for their ability to thrive in arid environments</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 259/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>

</div>

<div className="card-wrapper">
<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 2.png"
            alt="Swiss cheese Plant" 
            className="plant-img3" 
          />
        </div>
      <div className="cactus-info">
          <h2>Swiss cheese Plant</h2>
          <p>It is popular tropical houseplant known for its distinctive, perforated leaves</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 400/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>

<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 2 (2).png"
            alt="Sansevieria plant" 
            className="plant-img3" 
          />
        </div>
      <div className="cactus-info">
          <h2>Sansevieria plant</h2>
          <p>It is a popular indoor plant admired for its striking appearance and low-maintainance nature.</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 450/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>

<div className="plantt-card">
        <div className="image-container">
          <img 
            src="\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 2 (3).png"
            alt="Agave plant" 
            className="plant-img3" 
          />
        </div>
      <div className="cactus-info">
          <h2>Agave plant</h2>
          <p>The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architecturural forms.</p>
        </div>
        <div className="card-footer">
          <span className="price">Rs. 359/-</span>
          <button className="cart-btn">
            <RiShoppingBag4Line />
          </button>
        </div>
      </div>
</div>
</div>




<div className='line5'>
<h1 className='mid-heading'>Customer review</h1>
<div className='flex1'>
<div className="review-card">
<div className="card-header">
  <div className='profile-pic'>
  <img src='\src\assets\Images\unsplash_3TLl_97HNJo.png'
  alt='Shelly Russel'
  className='avtar2'/>
  </div>
  <div className="header-text">
  <h3>Shelly Russel</h3>
  <div className='stars'>
  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
  </div>
  </div>
</div>
<p className='text'>Just got my hands on some absolutely awsome plants, and i couldn't be happier!</p>
</div>



<div className="review-card">
<div className="card-header">
  <div className='profile-pic'>
  <img src='\src\assets\Images\unsplash_3TLl_97HNJo.png'
  alt='Lula Rolfson'
  className='avtar2'/>
  </div>
  <div className="header-text">
  <h3>Shelly Russel</h3>
  <div className='stars'>
  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
  </div>
  </div>
</div>
<p className='text'>Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery makes such a huge difference in my home.</p>
</div>
<div className="review-card">
<div className="card-header">
  <div className='profile-pic'>
  <img src='\src\assets\Images\unsplash_3TLl_97HNJo.png'
  alt='Carol Huels'
  className='avtar2'/>
  </div>
  <div className="header-text">
  <h3>Carol Huels</h3>
  <div className='stars'>
  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
  </div>
  </div>
</div>
<p className='text'>It's like bringing a little piece of nature indoors.Definitely worth the investment-my plant collection has never looked better!</p>
</div>
</div>
</div>





<div className='line5'>
<h1 className='mid-heading'>Our Best o2</h1>
<div className='blur-card2'>
<div className='plant'>
<img src='\src\assets\Images\Rose Gold Feminine Calligraphy Monogram Logo(15) 3 (1).png'
className='green-plant'
alt='green-plant'/>    
</div>
<div className='detail'>
<h3 className='main-heading'>We Have Small And Best o2 Plants Collection's</h3>    
<p className='about'>Oxygen-producing plants, often referred to as "o2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.</p>
<p className='about'>Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to brethe.</p>
<div className='explore'>
<button className='explore-btn'>Explore</button>
<button className='shop-bag'><RiShoppingBag4Line /></button>
</div>
</div>
</div>
</div>

<div className="pagination2">
    <span className="dot active"></span>
    <span className="dot"></span>
    <span className="dot"></span>
</div>




<footer className="footer">
      <div className="footer-container">
        
    
        <div className="footer-col about">
          <div className="nav-logo">
            <img src='\src\assets\Images\plant 1.png'
            className='logo'
            alt='logo'/>
            <span className="logo-text">FloraVision<span>.</span></span>
          </div>
          <p className="footer-desc">
            "From lush indoor greens to vibrant outdoor blooms, our plants 
            are crafted to thrive and elevate your living environment."
          </p>
          <div className="social-links">
            <span>FB</span>
            <span>TW</span>
            <span>LI</span>
          </div>
        </div>

  
        <div className="footer-col links">
          <h3>Quick Link's</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/types">Type's Of plant's</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy</a></li>
          </ul>
        </div>

  
        <div className="footer-col newsletter">
          <h3>For Every Update.</h3>
          <div className="subscribe-box">
            <input type="email" placeholder="Enter Email" />
            <button type="submit">SUBSCRIBE</button>
          </div>
          <p className="copyright">FloraVision © all right reserve</p>
        </div>

      </div>
    </footer>
</section>



    
</div>
    
  )
}

export default Home;