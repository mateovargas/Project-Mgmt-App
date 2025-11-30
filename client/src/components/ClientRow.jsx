import { useMutation } from '@apollo/client/react';
import { Button } from 'react-bootstrap';
import { MdDelete } from 'react-icons/md';

import { DELETE_CLIENT } from '../mutations/clientMutations';
import { GET_CLIENTS } from '../queries/clientQueries';


const ClientRow = ({ client }) => {

    const [deleteClient] = useMutation(DELETE_CLIENT, {
        variables: {
            id: client.id
        },
        update(cache, { data: { deleteClient } }) {
            const { clients } = cache.readQuery({
                query: GET_CLIENTS
            });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: clients.filter(client => client.id !== deleteClient.id) }
            })
        },
    });

    return (
        <tr>
            <td>{client.name}</td>
            <td>{client.email}</td>
            <td>{client.phone}</td>
            <td>
                <Button variant='danger' className='btn-sm' onClick={deleteClient}>
                    <MdDelete className='m-1' />
                </Button>
            </td>
        </tr>
    )
}

export default ClientRow;