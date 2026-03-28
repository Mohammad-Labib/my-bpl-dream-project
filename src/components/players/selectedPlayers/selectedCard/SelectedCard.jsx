import React from 'react';
import { FaUserAlt } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const selectedCard = ({player,  handleDeleteSelectedPlayer}) => {
    return (
           <div  className='flex items-center justify-between p-6 rounded-xl border'>
                        <div className='flex items-center gap-4'>
                            <img 
                                src={player.playersImg} 
                                alt={player.playerName}
                                className='h-[75px] w-auto rounded-md'
                            />

                            <div>
                                <h2 className='flex gap-2 text-xl font-semibold items-center'><FaUserAlt /> {player.playerName}</h2>
                                <p className='text-gray-500'>{player.playerType}</p>
                            </div>
                        </div>

                        {/* Right side */}
                        <button className='text-red-500 text-xl' onClick={() => handleDeleteSelectedPlayer(player) }>
                            <MdDelete />
                        </button>

                </div>
    );
};

export default selectedCard;