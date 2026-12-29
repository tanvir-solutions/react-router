import { useLoaderData } from "react-router";
import Po from "../componants/Pos/Po";


const Posts = () => {
    const post =useLoaderData()
    return (
        <div>
            <h1>These is my post : {post.length}</h1>
            <div>
                {
                    post.map(pos => <Po pos={pos} key={pos.id}></Po>)
                }
            </div>
        </div>
    );
};

export default Posts;