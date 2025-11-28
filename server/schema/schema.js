import { GraphQLObjectType, GraphQLID, GraphQLList, GraphQLString, GraphQLSchema } from 'graphql';

import Project from '../models/Project.js';
import Client from '../models/Client.js';

//Client Type
const ClientType = new GraphQLObjectType({
    name: 'Client',
    fields: () => ({
        id: {
            type: GraphQLID
        },
        name: {
            type: GraphQLString
        },
        email: {
            type: GraphQLString
        },
        phone: {
            type: GraphQLString
        }
    })
});

//Project Type
const ProjectType = new GraphQLObjectType({
    name: 'Project',
    fields: () => ({
        id: {
            type: GraphQLID
        },
        name: {
            type: GraphQLString
        },
        description: {
            type: GraphQLString
        },
        status: {
            type: GraphQLString
        },
        cliet: {
            type: ClientType,
            resolve(parent, args) {
                //return clients.find(client => client.id === parent.clientId)
                return clients.findById(parent.clientId);
            }
        }
    })
});

const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        client: {
            type: ClientType,
            args: {
                id: {
                    type: GraphQLID
                }
            },
            resolve(parent, args) {
                //return clients.find(client => client.id === args.id);
                return Client.findById(args.id);
            }
        },
        clients: {
            type: new GraphQLList(ClientType),
            resolve(parent, args) {
                //return clients;
                return Client.find();
            }

        },
        project: {
            type: ProjectType,
            args: {
                id: {
                    type: GraphQLID
                }
            },
            resolve(parent, args) {
                //return projects.find(project => project.id === args.id)
                return Project.findById(args.id);
            }
        },
        projects: {
            type: new GraphQLList(ProjectType),
            resolve(parent, args) {
                //return projects;
                return Project.find();
            }
        }
    }
});

const schema = new GraphQLSchema({
    query: RootQuery
})

export default schema;