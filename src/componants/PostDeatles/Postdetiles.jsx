import { useLoaderData } from "react-router";


const Postdetiles = () => {
    const post =useLoaderData()
    return (
        <div>
           
            
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            ok
        </div>
    );
};

export default Postdetiles;