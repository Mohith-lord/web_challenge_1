"use client";
import { useState, useEffect } from "react";
import "./game.css";
import { useRouter } from "next/navigation";

export default function Game(){

  const btns = ["red","purple","green","yellow"];

  const [gameSeq, setGameSeq] = useState([]);
  const [userSeq, setUserSeq] = useState([]);
  const [level, setLevel] = useState(0);
  const [started, setStarted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    document.addEventListener("keypress", startGame);
  }, []);

  function startGame(){
    if(!started){
      setStarted(true);
      levelUp();
    }
  }

  function levelUp(){
    setUserSeq([]);
    setLevel(prev => prev + 1);

    let rand = Math.floor(Math.random()*4);
    let color = btns[rand];

    setGameSeq(prev => [...prev,color]);

    let btn = document.querySelector("." + color);
    btn.classList.add("flash");

    setTimeout(()=>{
      btn.classList.remove("flash");
    },250);
  }

  function btnPress(e){
    let btn = e.target;
    let color = btn.id;

    btn.classList.add("userflash");
    setTimeout(()=>{
      btn.classList.remove("userflash");
    },250);

    let newSeq = [...userSeq,color];
    setUserSeq(newSeq);
    checkAnswer(newSeq.length-1,newSeq);
  }

  function checkAnswer(idx, seq){
    if(seq[idx] === gameSeq[idx]){
      if(seq.length === gameSeq.length){
        setTimeout(levelUp,1000);
      }
    } else{
      alert("Game Over! Score: " + level);
      reset();
    }
  }

  function reset(){
    setStarted(false);
    setLevel(0);
    setGameSeq([]);
    setUserSeq([]);
  }

  return(
    <div>
      <h1>Simon Says Game</h1>
      <h2>{started ? `Level ${level}` : "Press any key to start"}</h2>

      <div className="btn-container">
        <div className="line-one">
          <div className="btn red" id="red" onClick={btnPress}>1</div>
          <div className="btn yellow" id="yellow" onClick={btnPress}>2</div>
        </div>

        

        <div className="line-two">
          <div className="btn green" id="green" onClick={btnPress}>3</div>
          <div className="btn purple" id="purple" onClick={btnPress}>4</div>
        </div>
      </div>
      <button 
            onClick={() => router.push("/leaderboard")}
        style={{
            marginTop: "30px",
            padding: "12px 25px",
            fontSize: "18px",
            cursor: "pointer",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#000",
            color: "white"
        }}
        >
            Leaderboard
        </button>
    </div>
    
  )
}