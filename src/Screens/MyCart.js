import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../Context/MyContext';

export default function MyCart() {

      // we use usecontext to update value of cart number from ui
      const{count,Setcount}=useContext(MyContext)



  // all cart items retrive in table using useEffect()

  const [all_items,Setall_items]=useState([])

  // total cart price 
  // const[Total_price,SetTotal_price]=useState(0);

  useEffect(()=>{
    async function Handle_cart_data(){
      try{
        const response= await axios.get('https://e-learning-backend-1-b4g9.onrender.com/allcartitems')
        
        Setall_items(response.data.data)
        
      }catch(err){
        console.log(err);
        
      }
    }
    Handle_cart_data()
    
  },[])

  // const Handle_price=()=>{
  //   all_items.map((single_item)=>{
  //     temp=temp+single_item.price
  //   })
  //   SetTotal_price(temp)
  // }


  // buy now payment integration
  const [amount,Setamount]=useState(0);
  const handlePayment = async () => {
    try {
      // Step 1: Call the backend to create an order
      const response = await fetch('https://e-learning-backend-1-b4g9.onrender.com/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
      });

      const data = await response.json();

      // Step 2: Load Razorpay checkout form
      const options = {
        key: 'rzp_test_ENBbIPCPkWKvi7',  // Replace with your Razorpay Key ID
        amount: amount* 100, // Amount in paise
        currency: 'INR',
        name: 'Soham Deshmukh',
        description: 'Test Payment',
        order_id: data.id,  // Order ID from backend
        handler: function (response) {
          // After payment, you will get the response with payment ID, etc.
          console.log('Payment Success:', response);

          // Step 3: Verify payment on the backend
          verifyPayment(response);
        },
        prefill: {
          name: 'Customer Name',
          email: 'customer@example.com',
          contact: '1234567890',
        },
        theme: {
          color: '#F37254',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Error creating order', error);
    }
  };

  const verifyPayment = async (paymentData) => {
    try {
      // Step 4: Verify the payment signature on the backend
      const response = await fetch('https://e-learning-backend-1-b4g9.onrender.com/verify-payment',{amount},{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          payment_id: paymentData.razorpay_payment_id,
          order_id: paymentData.razorpay_order_id,
          signature: paymentData.razorpay_signature,
        }),
      });

      const data = await response.text();
      console.log('Payment verification response:', data);
    } catch (error) {
      console.error('Error verifying payment', error);
    }
  };


  return (
    <div>
      <h2 style={{textAlign:'center', width:'20vw', padding:'10px 20px', backgroundColor:'aqua', justifySelf:'center', marginBottom:'5vh', marginTop:'5vh', borderBottomLeftRadius:'20px',borderTopRightRadius:'20px'}}>Cart Items</h2>
      {/* <h2>Total Price:{Total_price}</h2> */}
      <div>
        {
          all_items.length>0?
          <div style={{display:'flex', gap:'20px', marginLeft:'4vw'}}>
            {
              all_items.map((single_item)=>{
                
                
                return(
                  <div className='course_div' style={{}}>
                    <div className='C_image_div'>
                    <img id='c_image'  width='100%' height='100%' src={single_item.c_image} alt='course_image'></img>
                    </div>
                  <h4 className='user_course_name'>{single_item.course_name}</h4>
                  <p className='course_author'>{single_item.author}</p>
                  <p className='course_author'>{single_item.course_desc}</p>
                  <h4 className='price'>₹ {single_item.price}</h4>
                  <button id='btn_premium' onClick={()=>{
                    // console.log(single_item.price);
                    Setamount(single_item.price)
                    handlePayment()
                  }}>Buy Now</button>
                  <button id='btn_premium' onClick={async () => {
                    const cart_id = single_item.cart_id   // ✅ correct field
                    try {
                      const response = await axios.get('https://e-learning-backend-1-b4g9.onrender.com/deleteitem', { 
                        params: { cart_id: cart_id } 
                      })
                      console.log(response.data.msg);
                      alert(response.data.msg)
                      if(count>=1){
                        Setcount((prev) => prev - 1)
                      }

                      // delete hone ke baad UI se bhi remove karo
                      Setall_items(all_items.filter(item => item.cart_id !== cart_id))
                    } catch (err) {
                      console.log(err);
                      alert("Error deleting item")
                    }
                  }}>Delete item</button>

                  </div>
                )
              
              })

              // setting total price
              
            
            };
          </div>
          :<div style={{fontSize:'24px',justifySelf:'center', color:'red', fontWeight:'700' }}>The cart is Empty!</div>

        }
      </div>
      
      

    </div>
  )
}
