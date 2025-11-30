import AddClientModal from '../components/AddClientModal';
import AddProjectModal from '../components/AddProjectModal';
import Clients from '../components/Clients';
import Projects from '../components/Projects';

const HomeScreen = () => {
    return (
        <>

            <AddClientModal />
            <AddProjectModal />
            <Projects />
            <Clients />
        </>
    )
}

export default HomeScreen;