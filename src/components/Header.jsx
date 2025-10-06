import React from 'react'
import "./Header.css";
import Foooter from './Foooter';
import { Link } from 'react-router-dom';





const Header = () => {
  return (
    <div>
        <div id='section1'>
            <div className='text-center text-light'><br></br><br></br>
                <h1 id='head1' >React-App</h1><br></br><br></br><br></br><br></br><br></br><br></br>

                <Link to = '/'>
                 <button className='button1'>INTRODUCTION</button><br></br>
                </Link>
                
                <Link to='/components'>
                 <button className='button1 mt-5'>COMPONENTS</button><br></br>
                </Link>
                

                <Link to='/routing'>
                <button className='button1 mt-5'>ROUTING</button><br></br>
                </Link>
                
                 <Link to='/hooks'>
                 <button className='button1 mt-5'>HOOKS</button><br></br>
                 </Link>

            </div> <br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
            <Foooter/>
        </div>
        
    </div>
    
  )

}

export default Header
