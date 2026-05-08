import React from 'react';
import { getuser } from '../lib/data';
import UserCard from '@/component/UserCard';
import { cerateUser, deleteuser } from '../lib/actions';
import AddUser from '@/component/AddUser';

const UserPage = async() => {
    const user =await getuser()
    console.log(user)
    return (
      <div>
        <div className="flex items-center justify-between p-5">
          <h2>User Mangament {user.length} </h2>
          <AddUser cerateUser={cerateUser}></AddUser>
        </div>
        <div>
          <UserCard user={user} deleteuser={deleteuser}></UserCard>
        </div>
      </div>
    );
};

export default UserPage;