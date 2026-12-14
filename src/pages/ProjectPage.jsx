// src/pages/ProjectPage.jsx
import { useParams, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import projects from "../data/projects";

export default function ProjectPage() {
    const { id } = useParams();
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return (
            <Container className="py-5 text-center projects-page">
                <h2>Projeto não encontrado</h2>
                <Link to="/projects">Voltar para lista de projetos</Link>
            </Container>
        );
    }

    const { name, genre, universe, description } = project;

    return (
        <Container className="py-4 card-page">
            <Card className="shadow-sm card-expanded" >
                <Card.Body>
                    <h2 className="mb-3">{name}</h2>

                    <p className="text-muted">
                        <b>Gênero:</b> {genre || "a definir"}<br />
                        <b>Universo:</b> {universe || "Omniverso Hromeu"}
                    </p>

                    <div className="mt-3">
                        <h5>Descrição</h5>
                        <p>
                            {description && description.trim().length > 0
                                ? description
                                : "Descrição deste projeto ainda não foi escrita."}
                        </p>
                    </div>

                    <div className="mt-3">
                        <Link to="/projects">← Voltar para lista de projetos</Link>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}
