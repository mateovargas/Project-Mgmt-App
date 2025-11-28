import mongoose from 'mongoose';

//Different from GQL Schema
const ProjectSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Not Started', 'In Progress', 'Completed']
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    }
});

const ProjectModel = mongoose.model('Project', ProjectSchema);

export default ProjectModel;