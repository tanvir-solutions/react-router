import { Suspense, useState } from "react";
import { Link, Navigate } from "react-router";
import Userdetiles2 from "../Userdeatls2/Userdetiles2";

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false)
  const { id,name, email } = user;
  const userpromise  = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res=>res.json());

  const userStyle = {
    border:'2px solid yellow',
    borderRadius:'20px',
    padding:'10px',
    margin:'10px',
    
  }
  const  [visiteHome, setvisiteHome] = useState(false)
  if(visiteHome){
    return <Navigate to={"/"}></Navigate>
  }
  return (
    <div style={userStyle}>
      <h3>{name}</h3>
      <p>{email}</p>

      <Link to={`/users/${id}`} > show details</Link>
      <button onClick={()=>setShowInfo(!showInfo)}>{showInfo?'Hide':'Show'}  info </button>
      {
        showInfo && <Suspense fallback={<span>loading...</span>}>
          <Userdetiles2 userpromise={userpromise}></Userdetiles2>
        </Suspense>
      }
      <button onClick={()=>setvisiteHome(true)}>Home</button>
    </div>
  );
};

export default User;