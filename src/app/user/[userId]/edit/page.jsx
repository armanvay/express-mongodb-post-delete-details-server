import { updateuser } from '@/app/lib/actions';
import { getuserId } from '@/app/lib/data';
import { Button, Input, Label, Modal, TextField } from '@heroui/react';
import React from 'react';

const EditPage = async({params}) => {
    const { userId } = await params;
    const user =await getuserId(userId)
    console.log("editiing user",user)


    const updateUserWrapper = async(fromData)=>{
      "use server";
      return updateuser(userId,fromData)

    }


    
    return (
      <div>
        <h2>Editing user</h2>
        <div className='w-1/2 mx-auto'>
          <form action={updateUserWrapper}  className="flex flex-col gap-4">
            <TextField defaultValue={user?.name} className="w-full" name="name" type="text">
              <Label>Name</Label>
              <Input placeholder="Enter your name" />
            </TextField>
            <TextField defaultValue={user?.email} className="w-full" name="email" type="email">
              <Label>Email</Label>
              <Input placeholder="Enter your email" />
            </TextField>
            <TextField defaultValue={user?.role} className="w-full" name="Role" type="text">
              <Label>Role</Label>
              <Input placeholder="Your Role" />
            </TextField>
            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button type="submit" slot="close">
                {" "}
                + Update User
              </Button>
            </Modal.Footer>
          </form>
        </div>
      </div>
    );
};

export default EditPage;