import React from 'react'

const page = async({params}) => {
    const {id, reviewId} = await params;  
  return (
    <div>
      Review ID {id} {reviewId}
    </div>
  )
}

export default page
