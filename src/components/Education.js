import { Container, Row, Col, Card } from "react-bootstrap";

function Education() {
  return (
    <section id="education" className="section-light">
      <Container className="text-center">
        <div className="boxed-title mb-5">EDUCATION</div>

        <Row className="justify-content-center g-4">
          <Col md={6}>
            <Card className="content-card p-4 h-100">
              <h5>Bachelor of Technology (B.Tech)</h5>
              <p>Artificial Intelligence and Data Science</p>
              <p>Bannari Amman Institute of Technology</p>
              <p>Sathyamangalam, Tamil Nadu</p>
              <p>2023 – 2027</p>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="content-card p-4 h-100">
              <h5>Higher Secondary Education (HSC – 12th)</h5>
              <p>Tamil Nadu State Board</p>
              <p>Erode, Tamil Nadu</p>
              <p>2022 – 2023</p>

              <hr />

              <h5>Secondary School Leaving Certificate (SSLC – 10th)</h5>
              <p>Tamil Nadu State Board</p>
              <p>Erode, Tamil Nadu</p>
              <p>2020 – 2021</p>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Education;
