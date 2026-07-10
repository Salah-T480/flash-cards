import './App.css'
import { useState } from 'react'
import data from './js_qa.json'


function ProgressBar({curr,total}){
    const prc = Math.floor(((curr+1)/total)*100);
    return (
        <div className='prog_bar'>
            <div className="bar_span">
                <div className="bar" style={{width:prc+'%'}}></div>
                <span>{prc}%</span>
            </div>
            <div className="info">{curr+1} of {total}</div>
        </div>
    )
}

function Display({data,curr,isQuestion}){
    const field= isQuestion? 'question': 'answer' ;
    return(
        <div className="dis">
            <p>{data[curr][field]}</p>
        </div>
    )
}


function Controls({onNext,curr,setIsQuestion,isQuestion,total}){


    return(
        <div className="ctl">
            <button id="prv"
                 onClick={()=>{
                    setIsQuestion(true);
                    onNext((curr-1+total)%total);
                    }
                }
            >{'< Previous'}</button>
            <button id="hide_show"
                onClick={()=>setIsQuestion(!isQuestion)}>
                    {isQuestion?
                        'Show answer'
                        :"hide answer"}
            </button>
            <button id="nxt"
                onClick={()=>{
                    setIsQuestion(true);
                    onNext((curr+1+total)%total);
                    }
                }
            >{'Next >'}</button>
        </div>
    )
}
function Card({data,curr,onNext,isQuestion,setIsQuestion,total}){
    return(
        <div className="card">
            <Display data = {data} curr={curr} isQuestion={isQuestion} ></Display>
            <Controls onNext={onNext} curr={curr} setIsQuestion={setIsQuestion} isQuestion={isQuestion} total={total}></Controls>
        </div>
    )
}



function App(){
    const [curr,setCurr]= useState(0);
    const [isQuestion,setIsQuestion]=useState(true);
    const  total = data.length;
    
    return(
        <>
            <h1>Flash Cards</h1>
            <ProgressBar curr={curr} total={total}></ProgressBar>
            <Card data={data} curr ={curr} onNext={setCurr} isQuestion={isQuestion} setIsQuestion={setIsQuestion} total={total}></Card>
        </>
    )

}


export default App;