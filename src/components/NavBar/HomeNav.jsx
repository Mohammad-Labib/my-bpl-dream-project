import React from 'react';

const HomeNav = ({navInfo}) => {
    return (
        <li className=' mr-10'>
            <a href={navInfo.path}>{navInfo.name}</a>
        </li>

      
    );
};

export default HomeNav;