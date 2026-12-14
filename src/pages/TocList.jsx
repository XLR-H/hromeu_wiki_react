import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import TocCard from "../components/TocCard";
import tocs from "../data/tocs";

export default function TocList() {
    return (
        <Container className="py-4 card-index">
            <h1 className="mb-3 text-center">TOC — Mapa do Multiverso</h1>
            <p className="text-center text-muted mb-4">
                Cada TOC é um plano, uma variação de universo onde a história pode acontecer.
            </p>

            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {tocs.map((toc) => (
                    <Col key={toc.id}>
                        <TocCard toc={toc} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
