import Btn from "../component/BT"
import {Link} from "react-router-dom"
import Frm from "../component/form"
import About from "./about"
const Trial = () => {
    return (
        <>
            <h1>My Trial</h1>
                            <nav>
                <Link to="/">Home</Link><br /><br />
                <Link to="/About">about</Link> <br/>
                <Link to="/Frm">Form</Link>
                </nav>

                <Frm/>
                <Btn/>
                <About/>

        

                
            {/* <nav>
                <Link to="/">Menu</Link> <br />
                <Link to="/">About</Link><br />
                <Link to="/">Contact</Link><br />
            </nav> */}
        </>
    )
}

export default Trial

