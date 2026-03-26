import React from 'react'

function Counter() {
  return (
    <div className='bg-dark text-light d-flex justify-content-center align-items-center ' style={{height:"100vh"}}>
      <div className='border rounded d-flex flex-column align-items-center justify-content-center p-5'>
      <h1>10</h1>
      <div className='mt-5'>
        <button className='btn btn-warning '>Decrement</button>
        <button className='btn btn-danger ms-5'>Reset</button>
        <button className='btn btn-success ms-5'>Increment</button>
      </div>
      <div className='mt-5 d-flex'>
        <input className='form-control' type="text" placeholder='Enter the amount to be incremented!!!' />
        <button className='btn btn-primary ms-5'>Increment by Amount</button>
      </div>
      </div>
    </div>
  )
}

export default Counter