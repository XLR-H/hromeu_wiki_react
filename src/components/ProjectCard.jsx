// src/components/ProjectCard.jsx
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
    return (
        <Card className="card-itself shadow-sm h-100">
            <Link
                to={`/project/${project.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
            >
                <Card.Body className="text-center">
                    <h5 className="fw-bold mb-2">{project.name}</h5>

                    <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>
                        {project.genre || "Gênero a definir"}
                    </p>
                </Card.Body>
            </Link>
        </Card>
    );
}
