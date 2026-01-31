import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ title, desc, github }) {
  return (
    <Card
      style={{
        height: "100%",
        borderRadius: 18,
        padding: 24,
        transition: "all 0.3s ease",
        boxShadow: "0 15px 40px rgba(0,0,0,0.25)"
      }}
      className="h-100"
    >
      <h5 style={{ fontWeight: 600 }}>{title}</h5>

      <p style={{ color: "#555", marginTop: 10 }}>
        {desc}
      </p>

      <div style={{ marginTop: "auto" }}>
        <Button
          href={github}
          target="_blank"
          variant="dark"
          style={{
            borderRadius: 25,
            padding: "8px 18px"
          }}
        >
          <FaGithub style={{ marginRight: 8 }} />
          View on GitHub
        </Button>
      </div>
    </Card>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      style={{
        background: "#000",
        padding: "100px 0"
      }}
    >
      <Container>

        {/* SECTION TITLE */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 60
          }}
        >
          <div
            style={{
              display: "inline-block",
              border: "2px solid #fff",
              padding: "10px 30px",
              letterSpacing: 2,
              color: "#fff"
            }}
          >
            PROJECTS
          </div>
        </div>

        {/* PROJECT GRID */}
        <Row className="g-4">

          <Col md={6}>
            <ProjectCard
              title="FitFlow – MERN Fitness & Nutrition Ecosystem"
              desc="A full-stack MERN application for workout tracking, nutrition analysis, real-time data visualization, and secure user authentication with JWT."
              github="https://github.com/your-fitflow-repo"
            />
          </Col>

          <Col md={6}>
            <ProjectCard
              title="LiveGuard – AI Face Recognition & Liveness Detection"
              desc="A Python-based real-time biometric security system using YOLOv8, MTCNN, FaceNet, and eye-blink liveness detection with Flask and OpenCV."
              github="https://github.com/your-liveguard-repo"
            />
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Projects;
