import { Container, Card } from "react-bootstrap";

function About() {
  return (
    <section id="about" className="section-light">
      <Container className="text-center">
        <div className="boxed-title">ABOUT ME</div>

        <Card className="content-card p-5 mt-5">
          <p>
            I am a Front-end Developer and UI Designer with a strong interest in
            building clean, modern, and user-friendly web applications.
          </p>
          <p>
            I enjoy turning complex problems into simple, intuitive interfaces
            using technologies like HTML, CSS, JavaScript, React, and Bootstrap.
          </p>
          <p>
            My focus is always on usability, performance, and consistency while
            continuously improving my skills and learning new tools.
          </p>
        </Card>
      </Container>
    </section>
  );
}

export default About;
