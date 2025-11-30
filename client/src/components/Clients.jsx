import { useQuery } from '@apollo/client/react';
import { Table } from 'react-bootstrap';
import { MdDriveFileRenameOutline, MdEmail, MdDelete, MdPhoneEnabled } from "react-icons/md";

import { GET_CLIENTS } from '../queries/clientQueries';

import ClientRow from './ClientRow';
import Loader from './Loader';




const Clients = () => {

    const { loading, error, data } = useQuery(GET_CLIENTS);

    if (loading) return <Loader />;

    if (error) return <p>Something went wrong</p>;

    return (
        <>
            {!loading && !error && (
                <Table className='table-hover mt-3'>
                    <thead>
                        <tr>
                            <th><MdDriveFileRenameOutline className='m-1' /> Name</th>
                            <th><MdEmail className='m-1' /> Email</th>
                            <th><MdPhoneEnabled className='m-1' /> Phone</th>
                            <th><MdDelete className='m-1' /> Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.clients.map(client => (
                            <ClientRow key={client.id} client={client} />
                        ))}
                    </tbody>
                </Table>
            )}
        </>
    )
}

export default Clients;