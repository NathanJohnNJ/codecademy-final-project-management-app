import React from 'react';
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route, Routes } from "react-router-dom";
import Home from './pages/home';
import Projects from './pages/projects';
import Tasks from './pages/tasks';
import Teams from './pages/teams';
import User from './pages/user';
import Root from './pages/root';

export default function App() {
  
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={ <Home /> } />
      <Route path="/user" element={ <User />} />
      <Route path="/teams" element={ <Teams />} />
      <Route path="/tasks" element={ <Tasks />} />
      <Route path="/projects" element={ <Projects />} />
    </Route>
  ))


  return (
    <RouterProvider router={router} />
  )
}
