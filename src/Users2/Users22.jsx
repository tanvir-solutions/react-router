import { use } from 'react';

const Users22 = ({userPromise}) => {
    const userData = use(userPromise)
    console.log("data loding from 2 ",userData)
    return (
        <div>
            
        </div>
    );
};

export default Users22;