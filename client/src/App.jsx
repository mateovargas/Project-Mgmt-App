import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { Container } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './components/Header';
import HomeScreen from './pages/HomeScreen';
import NotFoundScreen from './pages/NotFoundScreen';
import ProjectScreen from './pages/ProjectScreen';

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        clients: {
          merge(existing, incoming) {
            return incoming
          }
        },
        projects: {
          merge(existing, incoming) {
            return incoming
          }
        },
      }
    }
  }
});

const client = new ApolloClient({
  link: new HttpLink({ uri: 'http://localhost:9000/graphql' }),
  cache,
});

function App() {

  return (
    <>
      <ApolloProvider client={client}>
        <BrowserRouter>
          <ToastContainer position="top-center" autoClose={1500} />
          <Header />
          <Container className='my-2'>
            <Routes>
              <Route path='/' element={<HomeScreen />} />
              <Route path='/project/:id' element={<ProjectScreen />} />
              <Route path='*' element={<NotFoundScreen />} />
            </Routes>
          </Container>
        </BrowserRouter>
      </ApolloProvider>
    </>
  )
}

export default App
