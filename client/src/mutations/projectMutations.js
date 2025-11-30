import { gql } from '@apollo/client';

const ADD_PROJECT = gql`
    mutation addProject($name: String!, $description: String!, $status: Enum!, $clientId: ID!){
        addProject(name: $name, description: $email, status: $status, clientId: $clientId){
            id
            name
            description
            status
            clientId
        }
    }
`;

/**const DELETE_CLIENT = gql`
    mutation deleteClient($id: ID!){
        deleteClient(id: $id){
            id
            name
            email
            phone
        }
    }
`;**/

export {
    ADD_PROJECT,
    //DELETE_CLIENT
};