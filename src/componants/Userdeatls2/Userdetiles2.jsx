import { use } from "react";


const Userdetiles2 = ({userpromise}) => {
    const {name , username} = use(userpromise);
    console.log('userdeitls',name, username)
   
    return (
        <div>
            <p><small>user Name : {username} </small></p>
            <p><small> Name : {name} </small></p>
        </div>
    );
};

export default Userdetiles2;