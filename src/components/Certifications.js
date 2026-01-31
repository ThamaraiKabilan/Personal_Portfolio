import { Container, Card } from "react-bootstrap";

function Certifications() {
  return (
    <section id="certifications" className="section-light">
      <Container className="text-center">
        <div className="boxed-title">CERTIFICATIONS</div>

        <Card className="content-card p-4 mt-5">
          Full Stack Web Development – Udemy
        </Card>

        <Card className="content-card p-4 mt-4">
          Front-End Development with React – Coursera
        </Card>
      </Container>
    </section>
  );
}

export default Certifications;
