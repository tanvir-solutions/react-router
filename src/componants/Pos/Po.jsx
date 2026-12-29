import { Link, useNavigate } from "react-router";


const Po = ({pos}) => {
    const {id,title} =pos
    const navgate = useNavigate();
    const handelNavigate =()=>{
        navgate('/mobiles')
    }
    return (
        <div style={{border:'2px solid red'}}>
            <h3>{title}</h3>
            
            <Link to={`/posts/${id}`}>
            <button> Show deatles</button></Link>
            <button onClick={handelNavigate}>Detailes Of:{id}</button>
        </div>
    );
};

export default Po;