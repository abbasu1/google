import React from 'react'
import { useNavigate } from 'react-router-dom'
const About = () => {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/dashboard');
  }
  return (
    <div>
      <h1>about section</h1>
      <button onClick={handleClick}>
        move to dashboard page
      </button>
    </div>
  )
}

export default About
