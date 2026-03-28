import React, { useState } from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Card = ({player, setCoin, coin ,setSelectedPlayers, selectedPlayers}) => {
    // console.log(player.price);
    const [isSelected, setIsSelected] = useState(false)
    const hendleChoosePlayers = () => {

          let newCoin = coin - player.price;
        if(newCoin >= 0){
            setCoin(coin - player.price)
        }else{
            toast.error("Not enough coin to purchase this players");
            return;
        }

         toast.success(`${player.playerName} is selected`)
        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers, player]) 

    
        }
    return (
                                <div className="card bg-base-100  shadow-sm">
                    <figure>
                        <img
                        src={player.playersImg}
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title"><FaUser /> {player.playerName}</h2>
        
                        <div className='flex justify-between gap-2 items-center'>
                          
                            <div className='flex gap-2 items-center'>
                                  <FaFlag />
                                <p>{player.playerCountry}</p>
                            </div>
                            <button className='btn '>{player.playerType}</button>
                        </div>
        
                          <div className="divider"></div>
        
                        <h2 className='font-bold'>Rating ({player.rating})</h2>
        
                        <div className='flex justify-between gap-4 font-bold'>
                            <p>{player.batting}</p>
                            <p className='text-right'>{player.bowllingStyle}</p>
                        </div>
                       
                        <div className="card-actions justify-between items-center">
                            <p className='font-semibold'>Price: ${player.price}</p>

                        <button 
                            className= {`btn ${isSelected ? "bg-gray-400 text-white cursor-not-allowed" : "btn-success"}`}
                            onClick= {hendleChoosePlayers} 
                            disabled={isSelected}>
                            {isSelected ? "Selected" : "Choose Player"}
                        </button>

                        </div>
                    </div>
        </div>
    );
};

export default Card;