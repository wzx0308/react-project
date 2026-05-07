import { createBrowserRouter } from 'react-router'
import Home from '../views/Home.jsx'
import About from '../views/About.jsx'
import Layout from '../layout'

const router = createBrowserRouter([
  // {
  //   path: '/',
  //   Component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       Component: Home,
  //     },
  //     {
  //       path: 'about',
  //       Component: About,
  //     },
  //   ]
  // }
  {
        path: '/',
        Component: Home,
      },
      {
        path: '/about',
        Component: About,
      },
])

export default router
