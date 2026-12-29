import { Outlet, useNavigation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Sidebar from "../Sidebar/Sidebar";
import './root.css'

const Root = () => {
    const navigation = useNavigation();
    const isNavigating = Boolean(navigation.location)
    return (
        <div>
            <Header></Header>
            <div  className="root-main">
              <Sidebar></Sidebar> 
            {isNavigating && <span>loading ... </span>}
              <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};


//loding use korar jonno go to->react router>data mode>pending ui

export default Root;