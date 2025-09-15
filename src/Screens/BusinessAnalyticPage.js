import React from 'react'

function BusinessAnalyticPage() {
  return (
    <div style={{padding:'5vh 5vw'}}>
      <div style={{display:'flex', gap:'15vw'}}>
        <div style={{width:'17vw', height:'30vh', display:'flex', flexDirection:'column', gap:'20px', padding:'20vh 0'}}>
        <h2>Ai For Business Leaders</h2>
        <p>Build an AI-habit for you and your team that builds hands-on skills to help you lead effectively.</p>
        <button style={{backgroundColor:'white', color:'blue', border:'1px solid blue', fontSize:'16px', padding:'1vh 2vw'}}> start Learning</button>
        </div>
        <img style={{width:'60vw', height:'80vh'}} src="https://cms-images.udemycdn.com/96883mtakkm8/32egVZ5YRgjxrz5mr45EwO/2328193d64d64dd0ab01b6019791da22/ai_for_business_leaders_photo__1_.png" alt="" loading="lazy"></img>
      </div>
    </div>
  )
}

export default BusinessAnalyticPage
