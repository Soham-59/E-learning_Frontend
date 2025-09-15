import React from 'react'

function Testimonials() {
  return (
    <div style={{padding:'5vh 5vw', backgroundColor:'whitesmoke'}}>
        <h2 >See what others are achieving through learning</h2>
      <div className='testimonial-box' style={{display:'flex', flexDirection:'row',gap:'2vw', marginTop:'5vh'}}>
        
        <div className='t_box1' style={{border:'1px solid black', width:'20vw', padding:'2vh 2vw', backgroundColor:'white' }}>
        <img src="https://s.udemycdn.com/browse_components/student-quote-unit/quote.svg" alt="" width="17.78" height="16" loading="lazy"></img>
        <p style={{fontSize:'14px', marginBottom:'4vh'}}>Udemy was rated the <b>most popular online course or certification program</b> for learning how to code according to <a target="_blank" rel="noreferrer" class="link" href="https://survey.stackoverflow.co/2023/#section-learning-to-code-online-course-platforms-to-learn-how-to-code">StackOverflow’s 2023 Developer survey</a>.</p>
        <img src="https://cms-images.udemycdn.com/96883mtakkm8/2PBcNgsQa3SvYWklkiN27r/5b8707cc79c8cae5774d5eb3b88b4001/logo_stackoverflow.svg" alt=""></img>
        <p style={{fontSize:'14px', marginBottom:'2vh'}}>37,076 responses collected</p>
        <p>View Web Development courses</p>
        </div>

        <div className='t_box1' style={{border:'1px solid black', width:'20vw', padding:'2vh 2vw' ,backgroundColor:'white'}}>
        <img src="https://s.udemycdn.com/browse_components/student-quote-unit/quote.svg" alt="" width="17.78" height="16" loading="lazy"></img>
        <p style={{fontSize:'14px', marginBottom:'4vh'}}>Udemy was truly <b>a game-changer and a great guide</b> for me as we brought Dimensional to life.</p>
        <div style={{display:'flex', gap:'10px', alignItems:'center', margin:'2vw 1vh'}}>
        <img src="https://cms-images.udemycdn.com/96883mtakkm8/1Djz6c0gZLaCG5SQS3PgUY/54b6fb8c85d8da01da95cbb94fa6335f/Alvin_Lim.jpeg" alt="" class="ud-avatar ud-avatar-image" width="48" height="48" loading="lazy" style={{width: '4.8rem',height: '4.8rem', borderRadius:'50%'}}></img>
        <div>
        <p style={{fontSize:'10px'}}>Alvin Lim</p>
        <p style={{fontSize:'12px'}}>Technical Co-Founder, CTO at Dimensional</p>

        </div>
        </div>
        <p style={{fontSize:'14px', marginBottom:'2vh'}}>37,076 responses collected</p>
        <p>View this iOS & Swift course</p>
        </div>

        {/* 3rd  */}

        <div className='t_box1' style={{border:'1px solid black', width:'20vw', padding:'2vh 2vw' ,backgroundColor:'white'}}>
        <img src="https://s.udemycdn.com/browse_components/student-quote-unit/quote.svg" alt="" width="17.78" height="16" loading="lazy"></img>
        <p style={{fontSize:'14px', marginBottom:'4vh'}}>Udemy was truly <b>a game-changer and a great guide</b> for me as we brought Dimensional to life.</p>
        <div style={{display:'flex', gap:'10px', alignItems:'center', margin:'2vw 1vh'}}>
        <img src="https://cms-images.udemycdn.com/96883mtakkm8/1Djz6c0gZLaCG5SQS3PgUY/54b6fb8c85d8da01da95cbb94fa6335f/Alvin_Lim.jpeg" alt="" class="ud-avatar ud-avatar-image" width="48" height="48" loading="lazy" style={{width: '4.8rem',height: '4.8rem', borderRadius:'50%'}}></img>
        <div>
        <p style={{fontSize:'10px'}}>Alvin Lim</p>
        <p style={{fontSize:'12px'}}>Technical Co-Founder, CTO at Dimensional</p>

        </div>
        </div>
        <p style={{fontSize:'14px', marginBottom:'2vh'}}>37,076 responses collected</p>
        <p>View this iOS & Swift course</p>
        </div>


        <div className='t_box1' style={{border:'1px solid black', width:'20vw', padding:'2vh 2vw' ,backgroundColor:'white'}}>
        <img src="https://s.udemycdn.com/browse_components/student-quote-unit/quote.svg" alt="" width="17.78" height="16" loading="lazy"></img>
        <p style={{fontSize:'14px', marginBottom:'4vh'}}>Udemy was truly <b>a game-changer and a great guide</b> for me as we brought Dimensional to life.</p>
        <div style={{display:'flex', gap:'10px', alignItems:'center', margin:'2vw 1vh'}}>
        <img src="https://cms-images.udemycdn.com/96883mtakkm8/1Djz6c0gZLaCG5SQS3PgUY/54b6fb8c85d8da01da95cbb94fa6335f/Alvin_Lim.jpeg" alt="" class="ud-avatar ud-avatar-image" width="48" height="48" loading="lazy" style={{width: '4.8rem',height: '4.8rem', borderRadius:'50%'}}></img>
        <div>
        <p style={{fontSize:'10px'}}>Alvin Lim</p>
        <p style={{fontSize:'12px'}}>Technical Co-Founder, CTO at Dimensional</p>

        </div>
        </div>
        <p style={{fontSize:'14px', marginBottom:'2vh'}}>37,076 responses collected</p>
        <p>View this iOS & Swift course</p>
        </div>




      </div>
    </div>
  )
}

export default Testimonials
