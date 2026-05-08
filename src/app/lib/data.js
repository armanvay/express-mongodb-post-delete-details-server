export const getuser =async ()=>{
    const res = await fetch("http://localhost:5000/user");
    const user = await res.json()
    return user
}
export const getuserId = async(userId)=>{
    const res = await fetch(`http://localhost:5000/user/${userId}`);
    const data =res.json()
    return data

}