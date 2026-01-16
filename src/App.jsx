
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Home.jsx';
import About from './About.jsx';
import Dashboard from './Dashboard.jsx';
import Navbar from './Navbar.jsx';
import Courses from './Courses.jsx';
import MockTest from './MockTest.jsx';
import Reports from './Reports.jsx';
import NotFound from './NotFound.jsx';
const router = createBrowserRouter([
  {
    path:'/',
    element: 
    <div>
      <Navbar/>
      <Home/>
    </div>
  },
  {
    path:'/about',
    element: 
    <div>
      <Navbar/>
      <About/>
    </div>
  },
  {
    path:'/dashboard',
    element: 
    <div>
      <Navbar/>
      <Dashboard/>
    </div>,
    children:[
      {
        path:'courses',
        element: <Courses/>
      },
      {
        path:'mock-tests',
        element:<MockTest/>
      },
      {
        path:'reports',
        element:<Reports/>
      },
      {
        path:'*',
        element:<NotFound/>
      }
    ]
  }
]); 
function App() {
  

  return (
  <div>
    <RouterProvider router={router}/>
    
  </div>
    
  )
}

export default App
 