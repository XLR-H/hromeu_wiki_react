// src/pages/Projects.jsx
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
    return (
        <Container className="py-4 card-page">
            <h1 className="mb-3 text-center">Projetos</h1>
            <p className="text-center text-muted mb-4">
                Ideias, jogos e universos em desenvolvimento dentro do Omniverso Hromeu.
            </p>

            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {projects.map((project) => (
                    <Col key={project.id}>
                        <ProjectCard project={project} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
