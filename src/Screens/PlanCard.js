import React from 'react'
import './PlanCard.css'
export default function PlanCard() {
  return (
    <div className='parent_class_cards'>
    {/* // card 1 */}
    <div className='plan_card_1'>
    <div style={{backgroundColor:'whitesmoke',padding:'0px 30px'}}>
      <h3 className='heading_3_1'>Personal Plan</h3>
      <p className='p1_1'>For You</p>
      <ul>
        <li>
            <span><svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 24 24" fill="gray"><path d="M20 22H18V20C18 18.3431 16.6569 17 15 17H9C7.34315 17 6 18.3431 6 20V22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13ZM12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"></path></svg></span>
            <p className='p1_2'>Individual</p>
        </li>
      </ul>
      </div>

    <div style={{padding:'0px 30px',paddingBottom:'15vh'}}>
      <h4 style={{fontWeight:'700'}}>Starting at ₹850 per month</h4>
      <p>Billed monthly or annually. Cancel anytime</p>
      <div style={{display:'flex'}}>
        <button style={{display:'flex', gap:'10px', padding:'10px 60px' ,alignItems:'center', fontSize:'18px', color:'white',backgroundColor:'rgb(91, 4, 172) ', borderStyle:'none', borderRadius:'5px',marginTop:'3vh' }}><p>Start Subscription</p> <div><svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 11H8V13H12V16L16 12L12 8V11Z"></path></svg></div></button>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh',marginTop:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Access to 12,000+ top courses</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center',marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Certification prep</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Goal-focused recommendations</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>AI-powered coding exercises</p>
      </div>

    </div>

    </div>

    <div className='plan_card_1'>
    <div style={{backgroundColor:'whitesmoke',padding:'0px 30px'}}>
      <h3 className='heading_3_1'>Personal Plan</h3>
      <p className='p1_1'>For You</p>
      <ul>
        <li>
            <span><svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 24 24" fill="gray"><path d="M20 22H18V20C18 18.3431 16.6569 17 15 17H9C7.34315 17 6 18.3431 6 20V22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13ZM12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"></path></svg></span>
            <p className='p1_2'>Individual</p>
        </li>
      </ul>
      </div>

    <div style={{padding:'0px 30px',paddingBottom:'15vh'}}>
      <h4 style={{fontWeight:'700'}}>Starting at ₹850 per month</h4>
      <p>Billed monthly or annually. Cancel anytime</p>
      <div style={{display:'flex'}}>
        <button style={{display:'flex', gap:'10px', padding:'10px 60px' ,alignItems:'center', fontSize:'18px', color:'white',backgroundColor:'rgb(91, 4, 172) ', borderStyle:'none', borderRadius:'5px',marginTop:'3vh' }}><p>Start Subscription</p> <div><svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 11H8V13H12V16L16 12L12 8V11Z"></path></svg></div></button>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh',marginTop:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Access to 12,000+ top courses</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center',marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Certification prep</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Goal-focused recommendations</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>AI-powered coding exercises</p>
      </div>

    </div>

    </div>

    {/* card3 */}

    <div className='plan_card_1'>
    <div style={{backgroundColor:'whitesmoke',padding:'0px 30px'}}>
      <h3 className='heading_3_1'>Personal Plan</h3>
      <p className='p1_1'>For You</p>
      <ul>
        <li>
            <span><svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 24 24" fill="gray"><path d="M20 22H18V20C18 18.3431 16.6569 17 15 17H9C7.34315 17 6 18.3431 6 20V22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13ZM12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"></path></svg></span>
            <p className='p1_2'>Individual</p>
        </li>
      </ul>
      </div>

    <div style={{padding:'0px 30px',paddingBottom:'15vh'}}>
      <h4 style={{fontWeight:'700'}}>Starting at ₹850 per month</h4>
      <p>Billed monthly or annually. Cancel anytime</p>
      <div style={{display:'flex'}}>
        <button style={{display:'flex', gap:'10px', padding:'10px 60px' ,alignItems:'center', fontSize:'18px', color:'white',backgroundColor:'rgb(91, 4, 172) ', borderStyle:'none', borderRadius:'5px',marginTop:'3vh' }}><p>Start Subscription</p> <div><svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 11H8V13H12V16L16 12L12 8V11Z"></path></svg></div></button>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh',marginTop:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Access to 12,000+ top courses</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center',marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Certification prep</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>Goal-focused recommendations</p>
      </div>

      <div style={{display:'flex', gap:'15px', alignItems:'center', marginBottom:'2vh'}}>
        <div>
        <svg xmlns="http://www.w3.org/2000/svg"  width={20} height={20} viewBox="0 0 24 24" fill="rgba(4,161,11,1)"><path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z"></path></svg>
        </div>
        <p>AI-powered coding exercises</p>
      </div>

    </div>

    </div>





    {/* parent div */}
    </div>
  )
}
