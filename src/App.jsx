import { useState } from 'react'
import React from 'react'
import {Routes, Route, Link } from 'react-router'
import TaskList from './components/TaskList'
import TaskDetail from './components/TaskDetail'
import './App.css'


function App() {
  

  return (
    <>
      <h1>List of Tasks</h1>
      
      
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/task/:id" element={<TaskDetail />} />
      </Routes>
    </>
  )
}

export default App
