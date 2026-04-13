let img1 = document.getElementById('img1')
let img2 = document.getElementById('img2')
let img3 = document.getElementById('img3')
let img4 = document.getElementById('img4')
let img5 = document.getElementById('img5')
let mainimg = document.getElementById('mainimg')
console.log(img1,img2,img3,img4,img5,mainimg);
if(localStorage.src !=''){
    mainimg.src=localStorage.src
    document.body.style.backgroundColor=localStorage.color
}

function choose(i){
   
   mainimg.src=i.src
   if(i.id==='img1'){
   document.body.style.backgroundColor='black'
   localStorage.color=document.body.style.backgroundColor

    
   }
   else if(i.id==='img2'){
    document.body.style.backgroundColor='black'
   localStorage.color=document.body.style.backgroundColor

   }
   else if(i.id==='img3'){
    document.body.style.backgroundColor='#3f3f3f'
   localStorage.color=document.body.style.backgroundColor

   }
   else if(i.id==='img4'){
    document.body.style.backgroundColor='white'
   localStorage.color=document.body.style.backgroundColor

   }
   else if(i.id==='img5'){
    document.body.style.backgroundColor='white'
   localStorage.color=document.body.style.backgroundColor

   }
   else{console.log('sorry');
   }




   
 
   localStorage.src=i.src
   
    
  
}
// img2.onclick= _=>{
//     mainimg.src=img2.src
// }



