import { useMutation, useQuery } from '@apollo/client/react';
import { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { FaList } from 'react-icons/fa';
import { LuSaveOff } from "react-icons/lu";
import { MdSave } from "react-icons/md";
import { toast } from 'react-toastify';

import { ADD_PROJECT } from '../mutations/projectMutations';
import { GET_CLIENTS } from '../queries/clientQueries';
import { GET_PROJECTS } from '../queries/projectQueries';

const AddProjectModal = () => {

    const [clientId, setClientId] = useState('');
    const [description, setDescription] = useState('');
    const [name, setName] = useState('');
    const [status, setStatus] = useState('new');
    const [show, setShow] = useState(false);

    const { data, error, loading } = useQuery(GET_CLIENTS)

    const [addProject] = useMutation(ADD_PROJECT, {
        variables: {
            name,
            description,
            status,
            clientId
        },
        update(cache, {
            data: { addProject }
        }) {
            const { projects } = cache.readQuery({ query: GET_PROJECTS });
            cache.writeQuery({
                query: GET_PROJECTS,
                data: { projects: projects.concat([addProject]) }
            })
        }
    });

    const handleClose = () => {
        setClientId('');
        setDescription('');
        setName('');
        setStatus('');
        setShow(false);
    }

    const handleShow = () => setShow(true);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (name === '' || description === '' || status === '' || clientId === '') {
            toast.error('Please fill in all project fields');
            return;
        }
        try {
            await addProject({
                variables: { name, description, status, clientId },
            });
            handleClose();
            toast.success('Project added');
        } catch (err) {
            toast.error(`Could not save project ${err.message}`);
        }
    }

    if (loading) return null
    if (error) return alert('Something went wrong');

    return (
        <>
            <Button variant="primary" onClick={handleShow} className='me-2'>
                New Project <FaList className='mb-1' />
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Project</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={onSubmit}>
                        <Form.Group className='my-2' controlId='name'>
                            <Form.Label>
                                Project Name
                            </Form.Label>
                            <Form.Control
                                type='text'
                                placeholder="Enter Project Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className='my-2' controlId='description'>
                            <Form.Label>
                                Description
                            </Form.Label>
                            <Form.Control
                                as='textarea'
                                placeholder="Enter Project Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className='my-2' controlId='status'>
                            <Form.Label>
                                Project Status
                            </Form.Label>
                            <Form.Select
                                placeholder="Set Initial Project Status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}

                            >
                                <option key='default' value=''>Select Status</option>
                                <option key='new' value="new">Not Started</option>
                                <option key='progress' value="progress">In Progress</option>
                                <option key='completed' value="completed">Completed</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className='my-2' controlId='clientId'>
                            <Form.Label>
                                Client
                            </Form.Label>
                            <Form.Select
                                placeholder="Choose a Client"
                                value={clientId}
                                onChange={(e) => setClientId(e.target.value)}

                            >
                                <option key='default' value=''>Select Client</option>
                                {data.clients.map((client) => (
                                    <option key={client.id} value={client.id}>{client.name}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        <Button variant="primary" type="submit" className='me-1'>
                            Save Project <MdSave className='mb-1' />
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

export default AddProjectModal;