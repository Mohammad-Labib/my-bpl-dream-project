import React from 'react';
import Players from '../Players';
import SelectedCard from './selectedCard/selectedCard';

const selectedPlayers = ({selectedPlayers, setSelectedPlayers, setCoin, coin}) => {
    console.log(selectedPlayers, "selectedPlayers");

    const handleDeleteSelectedPlayer = (player) =>{
        // console.log(player, 'players');

        const filterPlayers = selectedPlayers.filter(
            (selectedPlayers) => selectedPlayers.playerName !== player.playerName)
            // console.log(filterPlayers,'filterplayers');
            setSelectedPlayers(filterPlayers)
            setCoin(coin + player.price)
    }

    
    
    return (
        <div className="space-y-5">
            {
                selectedPlayers.length === 0 ? 
                <div className='h-[400px] flex items-center justify-center flex-col gap-4 rounded shadow bg-[rgba(90,24,90,0.3)]'>
                    <h2 className='font-semibold text-xl'>No players Selected yet</h2>
                    <p>Go to Available tab select players</p>
                </div>
                : selectedPlayers.map((player, ind) =>{
                    return (
                        <SelectedCard
                        key={ind}
                        player={player}
                        handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}
                        >

                        </SelectedCard>
                    )
                })
            }
        </div>
    );
};

export default selectedPlayers;