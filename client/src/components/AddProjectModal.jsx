import { useMutation, useQuery } from '@apollo/client/react';
import { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { FaList } from 'react-icons/fa';
import { LuSaveOff } from "react-icons/lu";
import { MdAdd, MdSave } from "react-icons/md";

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

    if (loading) return null
    if (error) return alert('Something went wrong');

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

    const onSubmit = (e) => {
        e.preventDefault();
        if (name === '' || description === '' || status === '' || clientId === '') {
            alert('Please fill in all fields for the project.');
        }
        addProject(clientId, description, name, status);
        setClientId('');
        setName('');
        setDescription('');
        setStatus('new');
        setShow(false);
    }

    return (
        <>
            <Button variant="primary" onClick={handleShow}>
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
                                id='name'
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
                                id='description'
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
                                id='status'
                                placeholder="Set Initial Project Status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}

                            >
                                <option value="new">Not Started</option>
                                <option value="progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className='my-2' controlId='clientId'>
                            <Form.Label>
                                ClientId
                            </Form.Label>
                            <Form.Control
                                type='text'
                                id='clientId'
                                placeholder="Set Client ID for Project"
                                value={clientId}
                                onChange={(e) => setStatus(e.target.value)}
                            />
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