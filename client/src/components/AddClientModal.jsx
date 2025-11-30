import { useMutation } from '@apollo/client/react';
import { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { LuSaveOff } from "react-icons/lu";
import { MdAdd, MdSave } from "react-icons/md";
import { toast } from 'react-toastify';

import { ADD_CLIENT } from '../mutations/clientMutations';
import { GET_CLIENTS } from '../queries/clientQueries';

const AddClientModal = () => {

    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [show, setShow] = useState(false);

    const [addClient] = useMutation(ADD_CLIENT, {
        variables: {
            name,
            email,
            phone
        },
        update(cache, {
            data: { addClient }
        }) {
            const { clients } = cache.readQuery({ query: GET_CLIENTS });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: clients.concat([addClient]) }
            })
        }
    })

    const handleClose = () => {
        setEmail('');
        setName('');
        setPhone('');
        setShow(false);
    }

    const handleShow = () => setShow(true);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (name === '' || email === '' || phone === '') {
            toast.error('Please fill in all client fields');
            return;
        }
        try {
            await addClient({ variables: { name, email, phone } });
            toast.success('Client added');
            handleClose();
        } catch (err) {
            toast.error(`Could not save client: ${err.message}`);
        }
    }

    return (
        <>
            <Button variant="secondary" onClick={handleShow} className='me-2'>
                Add Client <MdAdd className='mb-1' />
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Client</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={onSubmit}>
                        <Form.Group className='my-2' controlId='name'>
                            <Form.Label>
                                Full Name
                            </Form.Label>
                            <Form.Control
                                type='text'
                                placeholder="Enter Client's Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className='my-2' controlId='email'>
                            <Form.Label>
                                Email
                            </Form.Label>
                            <Form.Control
                                type='text'
                                placeholder="Enter Client's Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className='my-2' controlId='phone'>
                            <Form.Label>
                                Phone Number
                            </Form.Label>
                            <Form.Control
                                type='text'
                                placeholder="Enter Client's Phone Number (XXX-XXX-XXXX)"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </Form.Group>
                        <Button variant="secondary" type="submit" className='me-1'>
                            Save Client <MdSave className='mb-1' />
                        </Button>
                        <Button variant='warning' onClick={handleClose}>
                            Close without Saving <LuSaveOff className='mb-1' />
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default AddClientModal