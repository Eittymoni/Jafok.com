import Button from '@/components/ui/button/Button'
import React from 'react'
import { CiSearch } from 'react-icons/ci'

const SearchModify:React.FC= () => {
  return (
    <div>
        
        <Button className="flex gap-1  items-center justify-center cursor-pointer  text-white md:text-sm text-[10px] ">
           Modify Search
              <CiSearch className=" md:w-6 md:h-6 w-4 h-4 text-primary" />
            </Button>
    </div>
  )
}

export default SearchModify
