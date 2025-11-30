import { useMutation } from '@apollo/client/react'
import { useState } from 'react';
import { Button, Container, Form } from 'react-bootstrap';
import { FaList } from 'react-icons/fa';
import { LuSaveOff } from "react-icons/lu";
import { MdSave } from "react-icons/md";
import { toast } from 'react-toastify';

import { GET_PROJECT } from '../queries/projectQueries';
import { UPDATE_PROJECT } from '../mutations/projectMutations';


const EditProjectForm = ({ project }) => {

    const [name, setName] = useState(project.name);
    const [description, setDescription] = useState(project.description);
    const [status, setStatus] = useState(() => {
        switch (project.status) {
            case 'Not Started':
                return 'new';
            case 'In Progress':
                return 'progress';
            case 'Completed':
                return 'completed';
            default:
                return '';
        }
    });

    const [updateProject] = useMutation(UPDATE_PROJECT, {
        variables: {
            id: project.id,
            name,
            description,
            status
        },
        refetchQueries: [{
            query: GET_PROJECT,
            variables: {
                id: project.id
            }
        }]
    })

    const onSubmit = async (e) => {
        e.preventDefault();
        console.log({ name, description, status });
        if (name === '' || description === '' || status === '') {
            toast.error('Please fill in all project fields');
            return;
        }
        try {
            await updateProject({
                variables: { id: project.id, name, description, status },
            });
            toast.success(`Project updated`);
        } catch (err) {
            toast.error(`Could not save project: ${err.message}`);
        }
    }

    return (
        <Container className='mt-5'>
            <h3>Update Project Details</h3>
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
                        <option value=''>Select Status</option>
                        <option value="new">Not Started</option>
                        <option value="progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </Form.Select>
                </Form.Group>
                <Button variant="primary" type="submit" className='me-1'>
                    Update Project <MdSave className='mb-1' />
                </Button>
            </Form>
        </Container>
    )
}

export default EditProjectForm