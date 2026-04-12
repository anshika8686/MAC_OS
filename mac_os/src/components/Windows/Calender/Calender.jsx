import React from 'react'
import "./Calender.scss"
import MacWindows from '../MacWindows'

const Calender = () => {
  return (
    <MacWindows>
        <div className="calender-window">
            <iframe
      src="https://calendar.google.com/calendar/embed?src=classroom111817766367304527285%40group.calendar.google.com&ctz=Asia%2FKolkata&mode=MONTH&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=0&showCalendars=0"
      style={{ border: 0, borderRadius: "10px" }}
      width="100%"
      height="100%"
      frameBorder="0"
      scrolling="no"
      title="Google Calendar"
    />
            
         
        </div>
    </MacWindows>
  )
}

export default Calender