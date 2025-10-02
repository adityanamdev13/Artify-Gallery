import React from 'react'

const Spinner = () => {
  return (
    <>
    <div className='text-center mt-3 mb-3'>  
    <div className="spinner-border text-primary "  role="status">
    <span className="visually-hidden">Loading...</span>
  </div>
  <div className='fw-bold'>Please wait...</div>
  </div>
  </>
  )
}

export default Spinner
