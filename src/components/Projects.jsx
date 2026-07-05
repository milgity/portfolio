import "./Projects.css";

const projects = [
    {
        title: "Book Store Management System",
        description:
            "A full-stack MERN application for managing books with authentication and CRUD operations.",
        tech: "React • Node.js • Express • MongoDB",
        github: "https://github.com/milgity",
        demo: "#",
    },
    {
        title: "Portfolio Website",
        description:
            "A responsive personal portfolio built with React to showcase my skills and projects.",
        tech: "React • CSS • JavaScript",
        github: "https://github.com/milgity",
        demo: "#",
    },
    {
        title: "Calculator App",
        description:
            "A simple calculator that performs basic arithmetic operations with a clean user interface.",
        tech: "HTML • CSS • JavaScript",
        github: "https://github.com/milgity",
        demo: "#",
    },
];

function Projects() {
    return (
        <section className="projects" id="projects">
            <h2>My Projects</h2>

            <p>
                Here are some projects I've built and continue to improve.
            </p>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <span>{project.tech}</span>

                        <div className="project-buttons">
                            <a href={project.github} target="_blank" rel="noreferrer">
                                GitHub
                            </a>

                            <a href={project.demo}>
                                Live Demo
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;