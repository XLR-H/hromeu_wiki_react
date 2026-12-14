import { useParams, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import characters from "../data/characters";

export default function CharacterPage() {
  const { id } = useParams();
  const character = characters.find((c) => c.id === id);

  if (!character) {
    return (
      <Container className="py-5 text-center">
        <h2>Personagem não encontrado</h2>
        <Link to="/characters">Voltar para lista</Link>
      </Container>
    );
  }

  return (
    <Container className="py-4 card-page">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm card-expanded">
            <Row className="g-0">
              <Col md={4}>
                <Card.Img
                  src={character.image}
                  alt={character.name}
                  style={{ objectFit: "cover", height: "100%" }}
                />
              </Col>
              <Col md={8}>
                <Card.Body className="card-expanded">
                  <Card.Title className="mb-3">{character.name}</Card.Title>

                  <ul style={{ paddingLeft: "1rem", marginBottom: "1rem" }}>
                    <li><b>Raça:</b> {character.race}</li>
                    <li><b>Poder Psíquico:</b> {character.psychic}</li>
                    <li><b>Idade:</b> {character.age}</li>
                  </ul>

                  <div>
                    <h6>Bio</h6>
                    <p> {character.bio} </p>
                  </div>

                  <Link to="/characters">← Voltar para personagens</Link>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
