import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

export default function Home() {
  return (
    <Container className="text-center p-5 card-index">
      <h1 className="display-4 mb-4">HROMEU — Wiki Oficial</h1>
      <p className="lead mb-5">
        Enciclopédia do universo: raças, poderes, mecânias de jogo,
        personagens e todo o lore do multiverso Hromeu.
      </p>

      <Button
        variant="primary"
        size="lg"
        href="/characters"
        className="d-block mx-auto mb-3"
      >
        Personagens
      </Button>

      <Button
        variant="primary"
        size="lg"
        href="/tocs"
        className="d-block mx-auto mb-3"
      >
        Mapa do Multiverso (TOC)
      </Button>

      <Button
        variant="primary"
        size="lg"
        href="/projects"
        className="d-block mx-auto mb-3"
      >
        Projetos
      </Button>

    </Container>
  );
}
