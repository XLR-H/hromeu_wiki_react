import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import characters from "../data/characters";
import CharacterCard from "../components/CharacterCard";

export default function Characters() {
  return (
    <Container className="py-4 card-page">
      <h1 className="mb-4 text-center">Personagens</h1>
      <p className="text-center text-muted mb-4">
        Selecione um personagem para ver a ficha completa.
      </p>

      <Row>
        {characters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </Row>
    </Container>
  );
}
