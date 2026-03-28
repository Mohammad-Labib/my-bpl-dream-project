import React from 'react';

const Banner = () => {
    return (
        <div className="hero bg-primary/50 container mx-auto mt-8 h-[400px] rounded">
  <div className="hero-content text-center">
    <div className="">
        <img src="src/assets/banner-main.png" alt=""  className='mx-auto block '/>
      <h1 className="text-4xl font-bold">Assemble Your Ultimate Dream 11 Cricket Team</h1>
      <p className="py-6">
        Beyond Boundaries Beyond Limits
      </p>
      <button className="btn bg-[#42fe29a8]  btn-outline ">Claim Free Credit</button>
    </div>
  </div>
</div>
    );
};

export default Banner;