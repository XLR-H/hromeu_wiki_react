import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";

export default function CharacterCard({ character }) {
  return (
    <Col xs={12} sm={6} md={4} lg={3} className="mb-4">
      <Card className="h-100 shadow-sm card-itself">
        <Link
          to={`/character/${character.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <Card.Img
            variant="top"
            src={character.image}
            alt={character.name}
            style={{ objectFit: "cover", height: "220px" }}
          />
          <Card.Body>
            <Card.Title className="mb-2 text-center">
              {character.name}
            </Card.Title>
            <Card.Text className="text-center mb-1">
              <b>Raça:</b> {character.race}
            </Card.Text>
            <Card.Text className="text-center text-muted" style={{ fontSize: "0.9rem" }}>
              {character.psychic}
            </Card.Text>
          </Card.Body>
        </Link>
      </Card>
    </Col>
  );
}
