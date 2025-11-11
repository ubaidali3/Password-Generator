
import { useCallback, useState,useEffect, useRef } from 'react'
import './App.css'




function App() {
let [length,setLength]=useState(1)
let [Numberallowed,setnumberAllowed]=useState(false)
let [charAllowed,setCharallowed]=useState(false)
let [Password,setPassword]=useState("")


let passowrdRef=useRef(null)

let passwordGenerator=useCallback(()=>{
  let pass=""
  let str="ABCDRFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(Numberallowed){
    str+="1234567890"

  }
  if(charAllowed){
    str+="!@#$%^&*(){}<>?/.,"
  }
  for(let i=1;i<=length;i++){
    let char=(Math.random()*(str.length))
    pass+=str.charAt(char)
   
  }
  setPassword(pass)
},[length,charAllowed,Numberallowed,setPassword])


{/* beneath we use Useeffext hook */}

useEffect(()=>{passwordGenerator()},[length,Numberallowed,charAllowed,passwordGenerator])



{/*onCLick functon button to get a copy password */}
const CopyPasswordToClpboard=useCallback(()=>{
 passowrdRef.current?.select()
 window.navigator.clipboard.writeText(Password)
},[Password])





 return <>
 <div className='container'>
  <h1>Password Generator</h1>
  <div className='input-filed'>
    <input type="text" placeholder='' readOnly  value={Password} ref={passowrdRef}/>
    <button  type='button' className='btn' onClick={CopyPasswordToClpboard}>Copy</button>
  </div>


  <div className="d-flex align-items-center gap-3 small">
  <div className='d-flex align-items-center gap-2'>
    <input type="range" max={100} min={1}  value={length} className='form-range' onChange={e=>setLength(e.target.value)}/>
    <label className='form-label mb-0'>length:{length}</label>
  </div>
  {/* number dev */}
  <div className="form-check d-flex align-items-center gap-1 mb-0">
    <input
      type="checkbox"
      className="form-check-input m-0"
      id="numberInput"
      defaultChecked={Numberallowed}
      onChange={() => setnumberAllowed((prev) => !prev)}
    />
    <label className="form-check-label mb-0" htmlFor="numberInput">
      Numbers
    </label>
  </div>
  
  {/* number dev */}
  <div className="form-check d-flex align-items-center gap-1 mb-0">
    <input
      type="checkbox"
      className="form-check-input m-0"
      id="characterInput"
      defaultChecked={charAllowed}
      onChange={() => setCharallowed((prev) => !prev)}
    />
    <label className="form-check-label mb-0" htmlFor="characterInput">
      Characters
    </label>
  </div>
  </div>

 </div>
 </>
}

export default App
