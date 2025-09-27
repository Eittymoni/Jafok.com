import React from 'react';
import WhoWeAre from './WhoWeAre/WhoWeAre';
import WhatWeDo from './WhatWeDo/WhatWeDo';

const AboutCompany:React.FC = () => {
  return (
   <div className='py-15'>
               <div className="container mx-auto ">
                   <div className="md:max-w-5xl mx-auto md:flex gap-4 px-2 w-full ">
                       {/* who We are card */}
                       <div className="md:w-1/2 px-2 w-full">
                          <WhoWeAre/>
   
   
                       </div>
                       {/* waht we do card */}
                       <div className="md:w-1/2 md:mt-25 mt-5 px-2  w-full ">
                         <WhatWeDo/>
                       </div>
                       
                   </div>
   
   
               </div>
   
   
           </div>
  );
}

export default AboutCompany;
