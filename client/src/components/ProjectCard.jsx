import { Button, Card, Col, Container } from 'react-bootstrap';

const ProjectCard = ({ project }) => {
    return (
        <Col className='md-4 mt-2'>
            <Card className='mb-1'>
                <Card.Body>
                    <Container className='d-flex justify-content-between align-items-center'>
                        <h5 className='card-title me-3'>{project.name}</h5>
                        <Button variant='info' href={`/project/${project.id}`}>View Project</Button>
                    </Container>
                    <p className="small">Status: <strong>{project.status}</strong></p>
                </Card.Body>
            </Card>
        </Col>
    )
}

export default ProjectCard