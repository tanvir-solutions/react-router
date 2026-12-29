import { Link } from "react-router";


const Po = ({pos}) => {
    const {id,title} =pos
    return (
        <div style={{border:'2px solid red'}}>
            <h3>{title}</h3>
            
            <Link to={`/posts/${id}`}>
            <button> Show deatles</button></Link>
        </div>
    );
};

export default Po;