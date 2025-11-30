import { Container } from 'react-bootstrap';
import { FaExclamationTriangle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NotFoundScreen = () => {
    return (
        <Container className='d-flex flex-column justify-content-center align-items-center mt-5'>
            <FaExclamationTriangle size='5em' />
            <h1>404</h1>
            <p className='lead'>Sorry, this page does not exist</p>
            <Link to='/' className="btn btn-primary">Go Back</Link>
        </Container>
    )
}

export default NotFoundScreen