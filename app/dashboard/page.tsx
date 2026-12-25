import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link href={"/dashborad/reports"}>View Reports</Link>
    </div>
  )
}

export default page
