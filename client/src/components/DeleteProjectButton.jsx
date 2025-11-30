import { useMutation } from '@apollo/client/react';
import { Button, Container } from 'react-bootstrap'
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { GET_PROJECTS } from '../queries/projectQueries';
import { DELETE_PROJECT } from '../mutations/projectMutations';

const DeleteProjectButton = ({ projectId }) => {

    const navigate = useNavigate();

    const [deleteProject] = useMutation(DELETE_PROJECT, {
        variables: { id: projectId },
        onCompleted: () => navigate('/'),
        refetchQueries: [{ query: GET_PROJECTS }]
    });

    return (
        <Container className='d-flex justify-content-end mt-5 ms-auto'>
            <Button variant='danger' className='m-2' onClick={deleteProject}>
                <MdDelete className='icon' />Delete Project
            </Button>
        </Container>
    )
}

export default DeleteProjectButton