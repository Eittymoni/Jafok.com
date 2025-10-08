
import Button from '@/components/ui/button/Button'
import React from 'react'

const FlightDetails:React.FC = () => {
  return (
    <div>
        {/* Flight Details Button */}
       <Button className="bg-secondary text-white px-6 py-2 rounded-t-[30px] text-xs md:text-sm font-medium ">
            Flight Details
          </Button>
    </div>
  )
}

export default FlightDetails
