import { useQuery } from '@apollo/client/react'
import { Row } from 'react-bootstrap';

import { GET_PROJECTS } from '../queries/projectQueries';

import Loader from './Loader';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const { data, error, loading } = useQuery(GET_PROJECTS);

    if (error) return <p>Something Went Wrong</p>;
    if (loading) return <Loader />;

    return (
        data.projects.length > 0 ?
            (
                <Row className='mt-4'>
                    {data.projects.map((project) => <ProjectCard key={project.id} project={project} />)}
                </Row>
            ) :
            (
                <p>No Projects</p>
            )
    )
}

export default Projects