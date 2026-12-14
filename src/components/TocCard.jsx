import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

export default function TocCard({ toc }) {
    const { name, coordinates, notes } = toc;

    const coordT = coordinates?.T ?? "—";
    const coordO = coordinates?.O ?? "—";
    const coordC = coordinates?.C ?? "—";

    return (
        <Card className="card-itself shadow-sm h-100">
            <Link
                to={`/toc/${name}`}
                style={{ textDecoration: "none", color: "inherit" }}
            >
                <Card.Body className="text-center">

                    {/* Nome */}
                    <h5 className="fw-bold mb-2">{name}</h5>

                    {/* Coordenadas TOC */}
                    <p
                        className="mb-2"
                        style={{ fontSize: "0.9rem", fontWeight: "500", color: "#444" }}
                    >
                        ({coordT};{coordO};{coordC})
                    </p>

                    {/* Descrição curta */}
                    {notes && (
                        <p
                            className="text-muted mb-0"
                            style={{ fontSize: "0.85rem", minHeight: "2.5em" }}
                        >
                            {notes}
                        </p>
                    )}
                </Card.Body>
            </Link>
        </Card>
    );
}
