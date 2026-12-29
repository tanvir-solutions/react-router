import { useLoaderData } from "react-router";


const Posts = () => {
    const post =useLoaderData()
    return (
        <div>
            <h1>These is my post : {post.length}</h1>
        </div>
    );
};

export default Posts;