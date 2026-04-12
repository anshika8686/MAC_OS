import React from 'react'
import MacWindows from '../MacWindows'
import "./Notes.scss"
import { useState,useEffect } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark} from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Notes = () => {
    const [markdown, setmarkdown] = useState(null)
   useEffect(() => {
    fetch('/Notes.txt')
        .then(res => {
            console.log("Response:", res);
            return res.text();
        })
        .then(text => {
            console.log("Text:", text);
            setmarkdown(text);
        })
        .catch(err => console.log("Error:", err));
}, []);
    // useEffect(() => {
    //             fetch('/Notes.txt')
              
    //             .then(res=>res.text())
    //             .then(text=>setmarkdown(text))
    //         }, [])
            
  return (
        <MacWindows>
            <div className='note-window'>
               {markdown? 
                    <SyntaxHighlighter language='typescript' style={atelierDuneDark}>
                        {markdown}
                    </SyntaxHighlighter>
                    : <p>Loading....</p>}
            </div> 
        </MacWindows>
  )
}

export default Notes