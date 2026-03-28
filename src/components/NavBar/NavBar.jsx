import React from 'react';
import HomeNav from './HomeNav';
import coinImg from "../../assets/Coin.png"
import logo from "../../assets/logo.png"


const navData = [
  {
    "id": 1,
    "name": "Home",
    "path": "/"
  },
  {
    "id": 2,
    "name": "Fixture",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Teams",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Schedules",
    "path": "/blog"
  }
  
]

const NavBar = ({coin}) => {


    return (
   
        <nav className='flex justify-between container items-center mx-auto mt-6'>

            <img src={logo} alt="" />
            <ul className='flex items-center text-xl'>
                {
                    navData.map(navInfo => <HomeNav key={navInfo.id} navInfo = {navInfo}></HomeNav>)
                }
            </ul>

                    {/* <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="flex-none">
            <button className="btn btn-square btn-ghost"> 0 coin
            </button>
  </div>
</div> */}

                <button className="btn  flex text-xl"> {coin} coin
                    <img src={coinImg} alt="" />
            </button>
        </nav>
    );
    
};

export default NavBar;