import { Container } from "react-bootstrap";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt
} from "react-icons/fa";
import { SiFigma, SiMysql, SiMongodb, SiNodedotjs } from "react-icons/si";

function Skills() {
  const Skill = ({ icon, label }) => (
    <div className="skill-item">
      {icon}
      <span>{label}</span>
    </div>
  );

  return (
    <section id="skills" className="section-light">
      <Container className="text-center">
        <div className="boxed-title">SKILLS</div>

        <h6 className="skill-heading">USING NOW:</h6>
        <div className="skill-grid">
          <Skill icon={<FaHtml5 />} label="HTML5" />
          <Skill icon={<FaCss3Alt />} label="CSS3" />
          <Skill icon={<FaJs />} label="JAVASCRIPT" />
          <Skill icon={<FaReact />} label="REACT" />
          <Skill icon={<FaBootstrap />} label="BOOTSTRAP" />
          <Skill icon={<FaGitAlt />} label="GIT" />
          <Skill icon={<SiFigma />} label="FIGMA" />
        </div>

        <h6 className="skill-heading">LEARNING:</h6>
        <div className="skill-grid">
          <Skill icon={<SiNodedotjs />} label="NODEJS" />
          <Skill icon={<SiMysql />} label="MYSQL" />
          <Skill icon={<SiMongodb />} label="MONGODB" />
        </div>
      </Container>
    </section>
  );
}

export default Skills;
