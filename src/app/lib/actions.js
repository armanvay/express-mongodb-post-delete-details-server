import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const cerateUser = async(fromData)=>{
    "use server";
    const newUser =Object.fromEntries(fromData.entries())
    const res = await fetch("http://localhost:5000/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });
    
    
    const data =await res.json()
    if(data.insertedId){
        revalidatePath("/user")
    }
    return data

}





export const deleteuser = async(userId) => {
    "use server";
    const res = await fetch(`http://localhost:5000/user/${userId}`,{
        method:"DELETE"
    });
    const data =await res.json()
    if(data.deletedCount > 0){
        revalidatePath("/user")
    }
    console.log("after deleted",data)
    return data
}


export const updateuser = async (userId ,fromData) => {
  "use server";
  const editUser = Object.fromEntries(fromData.entries());
  const res = await fetch(`http://localhost:5000/user/${userId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(editUser),
  });
  const data = await res.json();
if(data.modifiedCount >0){
     revalidatePath("/user");
     redirect("/user")
}

  return data;
};