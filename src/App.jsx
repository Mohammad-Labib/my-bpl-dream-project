
import { Suspense, useState } from 'react';
import './App.css'
import NavBar from './components/NavBar/NavBar'
import Banner from './components/NavBar/banner/Banner';
import Players from './components/players/Players';
import { ToastContainer } from 'react-toastify';
import Footer from './components/NavBar/footer/Footer';
import { DiVim } from 'react-icons/di';

const fetchPlayer = async() => {
  const res = await fetch("/data.json");
  return res.json();
}

const fetchNavBar = async () =>  {
  const res = await fetch("/NavData.json");
  return res.json();
}

function App() { 
const NavBarPromise = fetchNavBar()

const playersPromise = fetchPlayer();

const [coin,setCoin] = useState(150000)

  return (
    <>
      <Suspense fallback={
        
         <div 
            className="flex justify-center items-center min-h-[300px]">
            <span className="loading loading-dots loading-xl"></span>
      </div>
        }>
         <NavBar NavBarPromise={NavBarPromise} coin={coin}></NavBar>
         <Banner></Banner>
         
      </Suspense>

    <Suspense fallback={
        <div 
            className="flex justify-center items-center min-h-[300px]">
            <span className="loading loading-dots loading-xl"></span>
      </div>
    }
      >
          <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
    </Suspense>

    <Suspense>
      <Footer></Footer>
    </Suspense>


    <ToastContainer />
    </>
  )
}

export default App
