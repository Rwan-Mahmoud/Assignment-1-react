import Navbar from "../../Components/Navbar/Navbar";
import Info from "../../Components/Info/Info";
import "./About.css";
export default function About() {
  return (
    <>
      <section className=" d-flex flex-column vh-100">
        <Navbar />
        <div className="aboutpage vh-100  d-flex flex-column justify-content-center align-items-center">
          <h1 className="text-white fw-bold text-center">about component</h1>

          <div className=" d-flex  align-items-center">
            <div className="line"></div>
            <div>
              <i className="fa-solid fa-star text-white px-3"></i>
            </div>
            <div className="line"></div>
          </div>

          <div className=" d-flex w-50 text-white">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>
        <Info />
      </section>
    </>
  );
}
