import React, { useEffect, useState } from "react";
import data from './data.json'


export default function Quote() {

    const [loading, setLoading] = useState(true)
    const [quote, setquote] = useState(null)

    useEffect(() => {
        setLoading(false)
        setquote(data)

        console.log("data", data)


    }, [])

    if (loading) return <h1>loading.....</h1>

    return (
         <>
      <h1>content: {quote[0].quote}</h1>
      <p>author: {quote[0].author}</p>
      <button onClick={() => setquote(data)}>get quote</button>
    </>
    )

}