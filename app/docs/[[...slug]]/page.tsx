import React from 'react'

const Page = async ({ params }) => {
    const { slug } = await params;

    return (
        <div>
            <h1>im Doc</h1>
            <h1>{slug}</h1>
        </div>
    )
}

export default Page;