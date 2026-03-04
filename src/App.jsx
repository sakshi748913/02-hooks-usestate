import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
function increaceNum(){
setNum(num+1)
}
function  decreaseNum(){
setNum(num-1)
}
function jump5Num(){
setNum(num+5)
}
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaceNum}>increace</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jump5Num}>incraese 5</button>
    </div>
  )
}

export default App