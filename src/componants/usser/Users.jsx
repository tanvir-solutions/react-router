import { useLoaderData } from "react-router";
import User from "./User"; 
const Users = () => {
  const users = useLoaderData();
  console.log(users);

  return (
    <div>
      <h1>Users Is Ok {users.length}</h1>
      <div>
        {users.map((user) => (
          <User key={user.id} user={user} />
        ))}
      </div>
        

    </div>
  );
};

export default Users;