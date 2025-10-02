//algoritmo que gera un número
let numsec = Math.floor(Math.random()* 10)+1;
console.log(numsec);
let tentativa = 0;



//função que compara os dado obtidos e faz um retorno para o usurario
function jogo() {
    
let palpite = document.getElementById("palpite").value;
tentativa++; 

    numsec = parseInt(numsec);
    palpite = parseInt(palpite);

    if (palpite === numsec) {
        document.getElementById("resposta").innerText = `Acertou Mizeravi com: ${tentativa} tentativas`;
        document.getElementById("foto").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM534PkjmchIp0ilewT5JncUARe6PJQ2qyaOWHEId-yPr-twmpy78Lu2YMT4wKXJ0SxKA&usqp=CAU";



            setTimeout(() =>{
                numsec = Math.floor(Math.random() * 10) + 1;
                console.log("Nuevo numero:", numsec);
                document.getElementById("resposta").innerText = "siguiente numero";
                document.getElementById("palpite").value = "";
                tentativa = 0;
                document.getElementById("contador").innerText = "";
            }, 2000);



    } else {
        document.getElementById("resposta").innerText = "ERROR";
        document.getElementById("foto").src = "https://media.istockphoto.com/id/1131230925/pt/vetorial/check-marks-red-cross-icon-simple-vector.jpg?s=612x612&w=0&k=20&c=HXuSsONpZnLZ0jlCWX83C0eOrGcfYvUb60-FpabG2f4=";
    }
    
}

/*
import { useState } from "react"
import "./App.css"
 
function App() {
  // estados
  const [numsec] = useState(Math.floor(Math.random() * 10) + 1) // número secreto fixo na montagem
  console.log(numsec)
  const [tentativa, setTentativa] = useState(0)
  const [palpite, setPalpite] = useState("")
  const [resposta, setResposta] = useState("")
  const [foto, setFoto] = useState("")
 
  function jogo() {
    setTentativa(tentativa + 1)
 
    if (Number(palpite) === numsec) {
      setResposta(`Acertou Mizeravii com ${tentativa + 1} tentativas`)
      setFoto("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM534PkjmchIp0ilewT5JncUARe6PJQ2qyaOWHEId-yPr-twmpy78Lu2YMT4wKXJ0SxKA&usqp=CAU")
    } else {
      setResposta("ErrouUUU")
      setFoto("https://media.istockphoto.com/id/1131230925/pt/vetorial/check-marks-red-cross-icon-simple-vector.jpg?s=612x612&w=0&k=20&c=HXuSsONpZnLZ0jlCWX83C0eOrGcfYvUb60-FpabG2f4=")
    }
  }
 
  return (
    <div className="geral">
      <h1>Bem vindo ao jogo do número secreto</h1>
      <p>Digite seu palpite no campo abaixo e veja se você acerta o número secreto</p>
 
      <h3>{resposta}</h3>
 
      <input
        type="number"
        placeholder="Digitar aqui"
        value={palpite}
        onChange={(e) => setPalpite(e.target.value)}
      />
      <p></p>
 
      <button onClick={jogo}>Clique aqui</button>
      <p></p>
      <img src={foto || null} alt="Resultado do jogo" />
    </div>
  )
}
 
export default App


/* el mio no del profe 
import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
let numsec = Math.floor(Math.random()* 10)+1;
console.log(numsec);
let tentativa = 0;


function App() {
  function jogo() {
    
let palpite = document.getElementById("palpite").value;
tentativa++; 

    numsec = parseInt(numsec);
    palpite = parseInt(palpite);

    if (palpite === numsec) {
        document.getElementById("resposta").innerText = `Acertou Mizeravi com: ${tentativa} tentativas`;
        document.getElementById("foto").src = "";



            setTimeout(() =>{
                numsec = Math.floor(Math.random() * 10) + 1;
                console.log("Nuevo numero:", numsec);
                document.getElementById("resposta").innerText = "siguiente numero";
                document.getElementById("palpite").value = "";
                tentativa = 0;
                document.getElementById("contador").innerText = "";
            }, 2000);



    } else {
        document.getElementById("resposta").innerText = "ERROR";
        document.getElementById("foto").src = "https://media.istockphoto.com/id/1131230925/pt/vetorial/check-marks-red-cross-icon-simple-vector.jpg?s=612x612&w=0&k=20&c=HXuSsONpZnLZ0jlCWX83C0eOrGcfYvUb60-FpabG2f4=";
    }
    
}


 
  return (
    <div className="geral">

        <h1>Bem-vindo ao jogo do numero secreto</h1>
        <p>Digite seu palpite no campo abaixo e veja se voce acerta a numero secreto</p>
        <h3 id="resposta"></h3>
        <input id="palpite" type="number" placeholder="Digite aqui"/>
        <p></p>
        <button onclick="">Clique</button>
        <p></p>
        <img id="foto" src="" alt="image dizendo se acertou ou ganhou"/>
    </div>
  
  )
}

export default App



*/
 

