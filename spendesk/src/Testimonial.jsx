import React from 'react'
import './Testmonial.css'
import Arrow from './assets/arrow.svg'

const Testimonial = () => {
  return (
    <main>
        <div className='inner'>
            <button>Testimonial</button>
            <h3>I ve used server  finance and always love to use it again  </h3>
            <h3>I ve used server  finance and always love to use it again  </h3>
            <h3>I ve used server  finance and always love to use it again  </h3>
            <h3>I ve used server  finance and always love to use it again  </h3>
        <p>Testimonial From Jacob Jones</p>
        </div>

        <div className='belowUnder'>
            <span>
                <h1>212k</h1>
                <p>Join a community of over 
                212023 users</p> 
            </span>
            <span>
                <h1>4.8+</h1>
                <p>Our users rate us 4.8 out of 5 </p> 
            </span>
            <span>
                <h1>98%</h1>
                <p>Join a community of over 
                212023 users</p>
            </span>
        </div>
        <div className='big-box'>
            <span>
                <h1>Switch To Smart, Trackable Spending </h1>
                <p>Where efficiency meets transparency in spending</p>
                <button>Book a Demo <img src={Arrow} alt="" /></button>
            </span>
        </div>
    </main>
  )
}

export default Testimonial
