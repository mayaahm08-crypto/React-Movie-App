
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './Components/layout/layout';
import Home from './Components/Home';
import Crime from './Components/Crime';
import Action from './Components/Action';




const routes = createBrowserRouter ([
 { path: '/', element: <Layout/> , children:[
  { path: "Spidderman", element:<Home/> },
  { path: "Crime", element:<Crime/> },
  { path: "Action", element:<Action/> }
 ]}
])

function App() {
  return (
    <RouterProvider router={routes} />
  );
}

export default App;
