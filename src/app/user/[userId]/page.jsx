import { getuserId } from '@/app/lib/data';
import React from 'react';

const UserDetils = async({params}) => {
    const {userId} =await params
    const user =await getuserId(userId)
 
    return (
        <div>
            <h2>User Details :{user.name}</h2>
            
        </div>
    );
};

export default UserDetils;