import { useParams, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import tocs from "../data/tocs";
import ReactMarkdown from "react-markdown";


export default function TocPage() {
    const { id } = useParams();

    // como usamos `name` na URL, vamos buscar por name
    const toc = tocs.find((t) => t.name === id);

    if (!toc) {
        return (
            <Container className="py-5 text-center toc-page">
                <h2>TOC não encontrado</h2>
                <Link to="/tocs">Voltar para o mapa do multiverso</Link>
            </Container>
        );
    }

    const { name, coordinates, notes, text } = toc;
    const coordT = coordinates?.T ?? "-";
    const coordO = coordinates?.O ?? "-";
    const coordC = coordinates?.C ?? "-";

    return (
        <Container className="py-4 card-page" >
            <Card className="shadow-sm card-expanded">
                <Card.Body>
                    <h2 className="mb-3">{name}</h2>

                    <p className="text-muted">
                        <b>Notas rápidas:</b> {notes || "(sem notas ainda)"}
                    </p>

                    <ul style={{ paddingLeft: "1rem", marginBottom: "1rem" }}>
                        <li><b>Coordenada T:</b> {coordT}</li>
                        <li><b>Coordenada O:</b> {coordO}</li>
                        <li><b>Coordenada C:</b> {coordC}</li>
                    </ul>

                    <div className="mt-3">
                        <h5>Descrição</h5>
                        <ReactMarkdown>
                            {text && text.trim().length > 0
                                ? text
                                : "Os detalhes sobre este plano ainda são um mistério."}
                        </ReactMarkdown>
                    </div>


                    <div className="mt-3">
                        <Link to="/tocs">← Voltar ao mapa do multiverso (TOC)</Link>
                    </div>
                </Card.Body>
            </Card>
        </Container >
    );
}
