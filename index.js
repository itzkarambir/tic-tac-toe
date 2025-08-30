let gameState=[null,null,null,null,null,null,null,null,null]
let turn=null;
let score=[0,0]
function randomTurn(){
    return Math.random()>.5?1:0;
}
const clicked=(e)=>{
    console.log("clicked")
    console.log(e.target.attributes)
    if(gameState[e.target.id]==null)
        {   
            if(turn==0){
                document.getElementById(`${e.target.id}`).innerHTML="o"
            }
            else {
                document.getElementById(`${e.target.id}`).innerHTML="x"
                
            }
        gameState[e.target.id]=turn;
        turn=turn==0?1:0;


        document.getElementById(e.target.id).classList.toggle("animate")
        setTimeout(() => {
            document.getElementById(e.target.id).classList.toggle("animate")
            
        }, 200);

        document.querySelector(".turn>h1").classList.toggle("animate")
        setTimeout(() => {
            document.querySelector(".turn>h1").classList.toggle("animate")
            
        }, 200);

        
    }
}
function reset(a=0) {

    
    gameState=[null,null,null,null,null,null,null,null,null]
    console.log("gameover")
    
    document.getElementById("0").innerHTML=""
    document.getElementById("1").innerHTML=""
    document.getElementById("2").innerHTML=""
    document.getElementById("3").innerHTML=""
    document.getElementById("4").innerHTML=""
    document.getElementById("5").innerHTML=""
    document.getElementById("6").innerHTML=""
    document.getElementById("7").innerHTML=""
    document.getElementById("8").innerHTML=""
    if(a==1) {

        turn=turn==0?1:0;
        if(turn==0) {
            score[0]=score[0]+1
        }
        else {
            score[1]=score[1]+1
        }
        document.querySelector(".main").style.display="none"
        document.querySelector(".over").style.display="flex"
        document.querySelector(".p1").innerHTML=score[1]
        document.querySelector(".p2").innerHTML=score[0]
        
        let i = turn==1?"x":"o"
        document.querySelector(".over>h1").innerHTML=`${i} has won`
    }


    turn=randomTurn()
    document.querySelector(".grid").classList.toggle("rotate")
    setTimeout(() => {
        document.querySelector(".grid").classList.toggle("rotate")
        
    }, 200);

}

const  win =  ()=> {
    document.querySelector(".turn>h1").innerHTML=turn==1?'X':"O";
    if(gameState[0]==gameState[1] && gameState[1]==gameState[2] && gameState[1]!=null){
        reset(1)
    }
    else if(gameState[3]==gameState[4] && gameState[4]==gameState[5] && gameState[4]!=null){
        reset(1)

    }
    else if(gameState[6]==gameState[7] && gameState[7]==gameState[8] && gameState[8]!=null){
        reset(1)

    }
    else if(gameState[0]==gameState[3] && gameState[3]==gameState[6] && gameState[0]!=null){
        reset(1)

    }
    else if(gameState[1]==gameState[4] && gameState[4]==gameState[7] && gameState[7]!=null){
        reset(1)

    }
    else if(gameState[2]==gameState[5] && gameState[5]==gameState[8] && gameState[2]!=null){
        reset(1)

    }
    else if(gameState[0]==gameState[4] && gameState[4]==gameState[8] && gameState[0]!=null){
        reset(1)

    }
    else if(gameState[2]==gameState[4] && gameState[4]==gameState[6] && gameState[2]!=null){
        reset(1)

    }
    let j=0;
    for(let i=0;i<gameState.length;i++) {
        if(gameState[i]==null) {
            j++;
            break;
        }
        if(i==8) {
            j=0;
            reset();
        }

    }

}


document.querySelector(".start>span").addEventListener('click',()=>{
    document.querySelector(".start").style.display="none";
    document.querySelector(".main").style.display="flex";
    turn=randomTurn();
})
document.querySelector(".over>span").addEventListener('click',()=>{
    document.querySelector(".over").style.display="none";
    document.querySelector(".main").style.display="flex";
})

document.getElementsByClassName("restart")[0].addEventListener('click',e=>{

    reset()


})

document.getElementsByClassName("xo")[0].addEventListener('click',clicked)
document.getElementsByClassName("xo")[1].addEventListener('click',clicked)
document.getElementsByClassName("xo")[2].addEventListener('click',clicked)
document.getElementsByClassName("xo")[3].addEventListener('click',clicked)
document.getElementsByClassName("xo")[4].addEventListener('click',clicked)
document.getElementsByClassName("xo")[5].addEventListener('click',clicked)
document.getElementsByClassName("xo")[6].addEventListener('click',clicked)
document.getElementsByClassName("xo")[7].addEventListener('click',clicked)
document.getElementsByClassName("xo")[8].addEventListener('click',clicked)

setInterval(win, 500);