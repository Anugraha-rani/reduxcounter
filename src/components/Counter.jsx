import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset, incrementByAmount } from '../redux/slices/counterSlice'
import { useRef } from 'react'

function Counter() {
  const {count} =useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()
  const inputRef = useRef()
  const handleIncrement=()=>{
    const amount = inputRef.current.value
    if(amount){
      dispatch(incrementByAmount(+amount))
      inputRef.current.value =""
    }else{
      alert("Enter valid amount")
    }
  }
  return (
    <div className='bg-dark text-light d-flex justify-content-center align-items-center ' style={{height:"100vh"}}>
      <div className='border rounded d-flex flex-column align-items-center justify-content-center p-5'>
      <h1 className='fs-1'>{count}</h1>
      <div className='mt-5'>
        <button onClick={()=>dispatch(decrement())} className='btn btn-warning '>Decrement</button>
        <button onClick={()=>dispatch(reset())} className='btn btn-danger ms-5'>Reset</button>
        <button onClick={()=>dispatch(increment())} className='btn btn-success ms-5'>Increment</button>
      </div>
      <div className='mt-5 d-flex'>
        <input ref={inputRef} className='form-control' type="text" placeholder='Enter the amount to be incremented!!!' />
        <button onClick={handleIncrement} className='btn btn-primary ms-5'>Increment by Amount</button>
      </div>
      </div>
    </div>
  )
}

export default Counter