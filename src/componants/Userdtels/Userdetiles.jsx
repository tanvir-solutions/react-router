import { useLoaderData, useNavigate, useParams } from "react-router";


const Userdetiles = () => {
    const user = useLoaderData();
    const{userId}= useParams();
    console.log(userId)
    // const params = useParams();
    // console.log(params.userId)
   const { name, email, website } = user;
     const navigate = useNavigate()

  return (
    <div>
      <h3>User details here</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Website: {website}</p>
      <button onClick={()=>navigate (-1)}>go back</button>
    </div>
  );
};

export default Userdetiles;