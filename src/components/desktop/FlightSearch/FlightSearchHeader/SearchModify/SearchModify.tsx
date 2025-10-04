import Button from '@/components/ui/button/Button'
import React from 'react'
import { FaSearch } from 'react-icons/fa'

const SearchModify:React.FC= () => {
  return (
    <div>
        
        <Button className="flex md:gap-3  items-center justify-center cursor-pointer  text-white md:text-base text-[10px] ">
           Modify Search
              <FaSearch className=" md:w-6 md:h-6 w-4 h-4 text-primary" />
            </Button>
    </div>
  )
}

export default SearchModify
