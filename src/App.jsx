import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllow,setNumberAllow]=useState(false)
  const [CharacterAllow,setCharacterAllow]=useState(false)
  const [Password,setPassword]=useState("")
  // useRef def 
  const PasswordRef = useRef(null)

  const PasswordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if(numberAllow) str += "0123456789"
    if(CharacterAllow) str += "!@#$%^&*_+=?/"

    for(let i = 1;i<=length;i++){
      let char = Math.floor(Math.random() * str.length);
    pass += str.charAt(char);
    }

    setPassword(pass)

  },[length,numberAllow,CharacterAllow,setPassword])

  const copyPasswordOnClipBoard = useCallback(()=>{
    PasswordRef.current?.select()
    PasswordRef.current?.setSelectionRange(8,100)
    window.navigator.clipboard.writeText(Password)
  },[Password])

  useEffect(()=>{
    PasswordGenerator()
  },[length,numberAllow,CharacterAllow,PasswordGenerator])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 text-center pb-1'>

    <h1 className='text-white text-center'>Password generator</h1>

    <div className='flex shadow rounded-lg overflow-hidden mb-4'>

    <input 
    type="text"
    value={Password}
    className='outline-none w-full py-1 px-3 bg-white text-black'
    placeholder='Password'
    readOnly
    ref={PasswordRef}
    />

    <button onClick={copyPasswordOnClipBoard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>

    </div>
     
    <div className='flex text-sm gap-x-2'>

      <div className='flex items-center gap-x-1'>

        <input type="range" 
        min={8}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label>Length: {length}</label>

      </div>

      <div className='flex items-center gap-x-1'>

      <input 
      type="checkbox"
      defaultChecked={numberAllow}
      id='numberInput'
      onChange={()=>{setNumberAllow((prev)=>!prev)}}
      />

    <label htmlFor="numberInput">Number</label>

      </div>

      <div className='flex items-center gap-x-1'>

      <input 
      type="checkbox"
      defaultChecked={CharacterAllow}
      id='characterInput'
      onChange={()=>{setCharacterAllow((prev)=>!prev)}}
      />

    <label htmlFor="characterInput">Character</label>

      </div>

    </div>

    </div>
    </>
  )
}

export default App
