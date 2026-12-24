import React from 'react'

const page = async ({params}) => {
    const {id} = await params; 
    console.log(id)
  return (
    <div>
      <h1>Product page {id}</h1>
    </div>
  )
}

export default page
