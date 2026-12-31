import design1 from "./design1.jpeg";
import design2 from "./design2.jpeg";
import design3 from "./design3.jpeg";

const projects = [
  {
    image: design1,
    name: "Horizon House",
    type: "Residential house, Cotonou, Benin",
    idea: "Inspired by the horizon, where sky meets earth, this is a modern family home with an unusual shape.",
    features: "Large windows, open spaces, natural light and an outdoor relaxation area.",
  },
  {
    image: design2,
    name: "Split Rock",
    type: "Botanical garden and visitor centre, Abomey-Calavi, Benin",
    idea: "Inspired by a splitting rock, the building becomes part of the garden, where visitors learn about plants and enjoy nature.",
    features: "Green spaces, plant displays, visitor areas and an outdoor garden.",
  },
  {
    image: design3,
    name: "Prism",
    type: "Art and light exhibition centre, Cotonou, Benin",
    idea: "Inspired by how a prism splits light, it uses angles and lighting to draw people in, especially at night.",
    features: "Diagonal form, large glass windows, LED lighting, exhibition and viewing areas.",
  },
];

export default function Projects() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>Design projects</h1>
        <span>02</span>
      </header>

      {projects.map((project) => (
        <div className="project" key={project.name}>
          <img src={project.image} alt={project.name} />
          <div>
            <h2>{project.name}</h2>
            <p><strong>{project.type}</strong></p>
            <p>{project.idea}</p>
            <p>{project.features}</p>
          </div>
        </div>
      ))}
    </section>
  );
}