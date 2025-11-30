import { ListGroup } from 'react-bootstrap';
import { MdDriveFileRenameOutline, MdEmail, MdPhoneEnabled } from "react-icons/md";

const ClientInfo = ({ client }) => {
    return (
        <>
            <h5 className='mt-5'>Client Information</h5>
            <ListGroup className='list-group'>
                <ListGroup.Item>
                    <MdDriveFileRenameOutline className="icon" /> {client.name}
                </ListGroup.Item>
                <ListGroup.Item>
                    <MdEmail className="icon" /> {client.email}
                </ListGroup.Item>
                <ListGroup.Item>
                    <MdPhoneEnabled className="icon" /> {client.phone}
                </ListGroup.Item>
            </ListGroup>
        </>
    )
}

export default ClientInfo