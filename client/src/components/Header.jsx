import { Image, Navbar, Container } from 'react-bootstrap';

import logo from './assets/logo (1).png';

const Header = () => {
    return (
        <Navbar bg='light' className='mb-4 p-0'>
            <Container>
                <a className="navbar-brand" href='/'>
                    <div className='d-flex'>
                        <Image src={logo} alt="logo" className="mr-2" />
                        <div className='navbar-brand'>Project Management</div>
                    </div>
                </a>
            </Container>
        </Navbar>
    )
}

export default Header;