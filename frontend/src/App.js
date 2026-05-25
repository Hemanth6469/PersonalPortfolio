import './App.css';
import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/projects")

    .then((response) => {

      setProjects(response.data);

    })

    .catch((error) => {

      console.log(error);

    });

  }, []);

  return (

    <div className="container">

      {/* Hero Section */}

      <div className="hero">

        <h1>Hemanth Manikantha Imandi</h1>

        <p className="subtitle">

          Full Stack Developer | React Developer

        </p>

        <button className="btn">

          View My Work

        </button>

      </div>

      {/* About */}

      <div className="card">

        <h2>About Me</h2>

        <p>

          Passionate Full Stack Developer interested in
          building modern websites and applications.

        </p>

      </div>

      {/* Skills */}

      <div className="card">

        <h2>Skills</h2>

        <div className="skills">

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Node.js</span>
          <span>MongoDB</span>

        </div>

      </div>

      {/* Projects */}

      <div className="card">

        <h2>Projects</h2>

        {

          projects.map((project) => (

            <div className="project" key={project._id}>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

            </div>

          ))

        }

      </div>

      {/* Contact */}

      <div className="card">

        <h2>Contact</h2>

        <p>Email: yourmail@gmail.com</p>

        <p>Phone: +91 9876543210</p>

      </div>

    </div>

  );

}

export default App;