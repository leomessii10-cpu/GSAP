//tweening- it is the basic animation type used in gsap 
// it includes three function :
// 1. gsap.to()- we have to give the ending location 
// 2.gsap.from()-we have to give the starting position
// 3.gsap.fromto()-we have to give 2 parameters - starting postion and ending position . 
//syntax used in gsap - 
// method(targets in quotes , { variables for example x : 200})
// gsap.to(".box",{x:200})

//one application of tweening with cristiano ronaldo example
document.addEventListener('DOMContentLoaded',()=>{
        gsap.to('#cris',{
            left:"10%",
            duration:3
        })
        
})

//kind of small mini project 