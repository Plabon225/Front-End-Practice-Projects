import React from 'react';
import {Container, Navbar} from "react-bootstrap";
import logo from '../image/logo.png';

const Nav = () => {
    return (
        <>
            <Navbar className='sticky-top nav' bg='light'>
                <Container>
                    <Navbar.Brand>
                        <img className='nav-logo' src={logo} alt="logo" />
                    </Navbar.Brand>
                </Container>
            </Navbar>
        </>
    );
};

export default Nav;