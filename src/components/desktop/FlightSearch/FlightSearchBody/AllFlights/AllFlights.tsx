"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { TbAdjustments } from 'react-icons/tb'
import SearchFilter from '../FlightSearchFilter/FlightSearchFilter'
import { Drawer } from '@mui/material'

const AllFlights: React.FC = () => {

  const [openFilter, setOpenFilter] = useState(false)


  return (
    <div className=' '>
      <div className=" flex justify-between gap-4">
        <div className="">
          <h2 className='text-base font-semibold'>All Flight </h2>
          <p className=' text-sm text-[#ADADAD]'>Showing 87 flights shorted from direct flights first</p>
        </div>

        {/* Filter Button */}
        <div className=" md:hidden block">
          <button className='flex items-center gap-1 px-2 cursor-pointer border border-secondary bg-primary text-white rounded-full '
            onClick={() => setOpenFilter(!openFilter)}
          >
            Filter
            <TbAdjustments />
          </button>
        </div>

      </div>
      {/* all Flight logo */}
      <div className="mt-1 overflow-x-auto">
        <Image src="/emirates-airlines-seeklogo.svg"
          alt='Emirates logo'
          height={50}
          width={100}

        />
      </div>

      {/* search Filter Drawer */}
      <Drawer
        anchor="right"
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        PaperProps={{
          sx: {
            width: { xs: "80%", sm: 300 },
          },
        }}
      >
        <SearchFilter onClose={() => setOpenFilter(false)} />
      </Drawer>


    </div>
  )
}

export default AllFlights
