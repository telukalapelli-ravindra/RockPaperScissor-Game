let  flag=0;
console.log(flag);


let player1=document.querySelector('.player-1 img')
let player2=document.querySelector('.player-2 img')
let btn=document.querySelector('button')
let winner=document.querySelector('.winner')


const gameValues=[{"name":"Rock","img":"https://images.unsplash.com/photo-1676617635786-d6b76102d326?q=80&w=1163&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
    ,{"name":"Paper","img":"https://images.unsplash.com/photo-1692368149715-d8beda212526?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHBhcGVyfGVufDB8fDB8fHww"}
    ,{"name":"Scissors",'img':'https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Npc3NvcnN8ZW58MHx8MHx8fDA%3D'}
]


//what beats what 
const beats={
    "Rock":"Scissors",
    "Paper":"Rocks",
    "Scissors":"Paper"
}
btn.addEventListener('click',function(){
    let num1=Math.floor(Math.random()*gameValues.length);
    let num2=Math.floor(Math.random()*gameValues.length);
    
    player1.innerHTML=gameValues[num1].name
player2.innerHTML=gameValues[num2].name

console.log(player1)
console.log(player2)

player1.setAttribute('src',gameValues[num1].img)
player2.setAttribute('src',gameValues[num2].img)



if(gameValues[num1]==gameValues[num2]){
winner.innerHTML="No winner"
}
else if(beats[gameValues[num1].name]===gameValues[num2].name){
winner.innerHTML="Player 1"

}
else{
    winner.innerHTML="Player 2"
}

})



