import React from 'react'
import MacWindows from '../MacWindows'
import "./Pdfviewer.scss"

const Pdfviewer = () => {
  return (
    <MacWindows>
        <div className="pdf-window">
            <iframe src='./resume.pdf'></iframe>
        </div>
    </MacWindows>
  )
}

export default Pdfviewer