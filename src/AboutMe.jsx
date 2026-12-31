const name = "RAIMI ABDOUSALAMI";
const school = "Primrose model private college";
const city = "Parakou";
const state = "Borgou State";
const country = "Benin";
const phone ="+2290157451524";
const email = "raheemabdulsalam66@gmail.com"
import photo from "./img.jpeg";

export default function AboutMe() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>About me</h1>
        <span>01</span>
      </header>

      <div className="intro">
        <div className="photo">
          <img className="photo" src={photo} alt="Portrait of Raheem" />
        </div>
        <div>
          <h2>Name</h2>
          <p>{name}</p>
          <h2>Education</h2>
          <p> I attended {school}. <br />Hoping to study Architecture.</p>
          <h2>Based in</h2>
          <p>{city}, {state}, {country}.</p>
          <h2>Contact</h2>
          <p>{email}<br />{phone}</p>
        </div>
      </div>

      <h2>A little about me</h2>
      <p>
        I am ambitious, curious and creative. I love exploring new opportunities,
        learning about different cultures and discovering new things and I have a
        keen interest in fashion and international affairs. I have big dreams, and
        I see education as one of my greatest opportunities to achieve them.
      </p>

      <h2>Why architecture</h2>
      <p>
        Architecture interests me because it is a place where creativity can become
        something real. I enjoy expressing myself, thinking outside the box and
        coming up with unique ideas. I want to study architecture to turn those
        ideas into meaningful spaces and build a successful, independent career.
      </p>

      <h2>What I care about</h2>
      <p>
        I care about comfort in the places where people live and learn. When a
        classroom or home traps heat, it becomes harder to concentrate and rest. I
        want to understand how good design, such as better airflow and shade, can
        keep buildings cool without depending on expensive electricity.
      </p>
    </section>
  );
}